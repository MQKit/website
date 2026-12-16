// After `astro build`: writes an index.md next to every page's index.html, made from the
// page's <main>, for AI tools and other agents that ask for Markdown (nginx serves it to
// requests with "Accept: text/markdown"; see deploy/nginx.conf). No dependencies: the
// built HTML is Astro's own, so a small tokenizer is enough.
//
//   node scripts/markdown.mjs [dist]
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const DIST = process.argv[2] ?? "dist";
const SITE = "https://mqkit.com";

// Elements whose content never reaches the Markdown.
const SKIP = new Set(["script", "style", "svg", "button", "noscript", "template", "video", "audio", "picture", "form", "select"]);
const VOID = new Set(["br", "img", "hr", "input", "meta", "link", "source", "wbr"]);
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rarr: "→", larr: "←", middot: "·", hellip: "…", mdash: "—", ndash: "–" };

const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENTITIES[e.toLowerCase()] ?? m;
  });

function attrs(s) {
  const out = {};
  for (const m of s.matchAll(/([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? "");
  return out;
}

// A tiny tree: { tag, a, kids } and strings.
function parse(html) {
  const root = { tag: "#root", a: {}, kids: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9]+)\s*>|<([a-zA-Z0-9]+)((?:\s+[^>]*?)?)\s*(\/?)>|([^<]+)/g;
  for (const m of html.matchAll(re)) {
    const top = stack[stack.length - 1];
    if (m[5] !== undefined) top.kids.push(decode(m[5]));
    else if (m[2]) {
      const node = { tag: m[2].toLowerCase(), a: attrs(m[3] || ""), kids: [] };
      top.kids.push(node);
      if (!VOID.has(node.tag) && !m[4]) stack.push(node);
    } else if (m[1]) {
      const tag = m[1].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === tag) { stack.length = i; break; }
    }
  }
  return root;
}

const hidden = (n) =>
  SKIP.has(n.tag) || n.a["aria-hidden"] === "true" || "hidden" in n.a || "data-md-skip" in n.a || /\b(sr-only|skip)\b/.test(n.a.class || "");

const url = (href) => (href.startsWith("/") ? SITE + href : href);
const squash = (s) => s.replace(/[ \t\r\n]+/g, " ");

// Inline text of a node, with links, bold, italics and code.
function inline(n) {
  if (typeof n === "string") return squash(n);
  if (hidden(n)) return "";
  const inner = () => n.kids.map(inline).join("");
  switch (n.tag) {
    case "br": return "\n";
    case "img": return n.a.alt ? n.a.alt : "";
    case "strong": case "b": { const t = inner().trim(); return t ? `**${t}**` : ""; }
    case "em": case "i": { const t = inner().trim(); return t ? `*${t}*` : ""; }
    case "code": case "kbd": { const t = inner().trim(); return t ? "`" + t + "`" : ""; }
    case "a": {
      const t = inner().trim();
      const href = n.a.href || "";
      if (!t) return "";
      if (!href || href.startsWith("#") || href.startsWith("javascript:")) return t;
      return `[${t}](${url(href)})`;
    }
    default: return inner();
  }
}

const BLOCK = new Set(["p", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li", "dl", "dt", "dd", "table", "blockquote", "pre", "section", "article", "div", "header", "footer", "nav", "aside", "main", "details", "summary", "figure", "figcaption", "hr"]);
const hasBlock = (n) => n.kids.some((k) => typeof k !== "string" && !hidden(k) && (BLOCK.has(k.tag) || hasBlock(k)));
const clean = (s) => s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();

function block(n, out, depth = 0) {
  if (typeof n === "string") { const t = squash(n).trim(); if (t) out.push(t); return; }
  if (hidden(n)) return;
  const tag = n.tag;
  const text = () => clean(n.kids.map(inline).join(""));
  if (/^h[1-6]$/.test(tag)) { const t = text(); if (t) out.push(`${"#".repeat(+tag[1])} ${t}`); return; }
  if (tag === "p" || tag === "figcaption" || tag === "summary") { const t = text(); if (t) out.push(tag === "summary" ? `**${t}**` : t); return; }
  if (tag === "pre") { out.push("```\n" + n.kids.map(inline).join("").trim() + "\n```"); return; }
  if (tag === "hr") { out.push("---"); return; }
  if (tag === "ul" || tag === "ol") {
    const items = [];
    let i = 1;
    for (const li of n.kids) {
      if (typeof li === "string" || li.tag !== "li" || hidden(li)) continue;
      const sub = [];
      if (hasBlock(li)) for (const k of li.kids) block(k, sub, depth + 1);
      else sub.push(clean(li.kids.map(inline).join("")));
      // A numbered list that prints its own numbers ("01") would number twice.
      if (tag === "ol" && /^0?\d+$/.test(sub[0] ?? "")) sub.shift();
      const body = sub.filter(Boolean).join("\n").replace(/\n/g, "\n  ");
      if (body) items.push(`${tag === "ol" ? `${i++}.` : "-"} ${body}`);
    }
    if (items.length) out.push(items.join("\n"));
    return;
  }
  if (tag === "dl") {
    const rows = [];
    const walk = (k) => {
      if (typeof k === "string" || hidden(k)) return;
      if (k.tag === "dt") rows.push(`- **${clean(k.kids.map(inline).join(""))}**`);
      else if (k.tag === "dd") rows[rows.length - 1] = (rows[rows.length - 1] ?? "-") + `: ${clean(k.kids.map(inline).join(""))}`;
      else k.kids.forEach(walk);
    };
    n.kids.forEach(walk);
    if (rows.length) out.push(rows.join("\n"));
    return;
  }
  if (tag === "table") {
    const rows = [];
    const walk = (k) => {
      if (typeof k === "string" || hidden(k)) return;
      if (k.tag === "tr") rows.push(k.kids.filter((c) => typeof c !== "string" && (c.tag === "td" || c.tag === "th")).map((c) => clean(c.kids.map(inline).join("")).replace(/\|/g, "\\|").replace(/\n/g, " ")));
      else k.kids.forEach(walk);
    };
    n.kids.forEach(walk);
    if (rows.length) {
      const w = Math.max(...rows.map((r) => r.length));
      const line = (r) => `| ${Array.from({ length: w }, (_, j) => r[j] ?? "").join(" | ")} |`;
      out.push([line(rows[0]), `|${" --- |".repeat(w)}`, ...rows.slice(1).map(line)].join("\n"));
    }
    return;
  }
  if (tag === "a" || !hasBlock(n)) { const t = clean(inline(n)); if (t) out.push(t); return; }
  for (const k of n.kids) block(k, out, depth);
}

function toMarkdown(html) {
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "").trim();
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "").trim();
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || SITE;
  const main = (html.match(/<main[^>]*>([\s\S]*)<\/main>/) || [])[1] || "";
  const out = [];
  block(parse(main), out);
  const body = out.filter((s, i) => s && s !== out[i - 1]).join("\n\n");
  return `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(desc)}\nurl: ${canon}\n---\n\n${body}\n`;
}

let count = 0;
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { if (name !== "_astro") walk(p); }
    else if (name === "index.html") {
      writeFileSync(join(dir, "index.md"), toMarkdown(readFileSync(p, "utf8")));
      count++;
    }
  }
})(DIST);
console.log(`markdown: ${count} pages`);
