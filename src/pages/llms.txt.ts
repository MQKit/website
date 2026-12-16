// /llms.txt (llmstxt.org): what MQKit is and where its pages are, for AI tools. Built from the
// same data as the pages, so it never says something the site does not. Each page also has a
// Markdown copy (index.md), written after the build by scripts/markdown.mjs.
import { SITE, APP_NAME, LATEST_VERSION, LATEST_DATE, REPO, COMPANY, INSTALLER_SIZE } from "../site";
import { AVAILABLE, CATEGORIES, toolUrl, toolNum } from "../data/tools";

const md = (path: string) => `${SITE}${path}index.md`;

export function GET() {
  const groups = CATEGORIES.map((c) => {
    const tools = AVAILABLE.filter((t) => t.category === c.id).sort((a, b) => toolNum(a) - toolNum(b));
    if (!tools.length) return "";
    const lines = tools.map((t) => `- [${t.name.en}](${md(toolUrl(t, "en"))}): ID:${toolNum(t)}. ${t.description.en}`);
    return `### ${c.name.en}\n\n${lines.join("\n")}\n`;
  }).filter(Boolean);

  const text = `# ${APP_NAME}

> ${APP_NAME} is a free Windows app (Windows 10 and 11, 64-bit) with ${AVAILABLE.length} tools to convert, compress and edit PDFs, images, documents, video and audio. Every conversion runs on the user's own PC: files are never uploaded, it works offline, there is no account, no watermark and no file size limit. It is open source (AGPL-3.0) and made by ${COMPANY.name}, Romania.

Current version: ${LATEST_VERSION} (${LATEST_DATE}), a signed ${INSTALLER_SIZE} installer. Large engines (FFmpeg, LibreOffice, AI models, the Tesseract text reader) are downloaded only the first time a tool needs them, from their official sources or MQKit's copies, and checked by SHA-256. Each tool has a permanent number (ID:1, ID:2 …) shown in the app; typing it in the app's search box opens that tool.

## Main pages

- [Home](${md("/")}): what ${APP_NAME} does and how it works
- [All tools](${md("/tools/")}): the ${AVAILABLE.length} tools by kind
- [Download](${md("/download/")}): the installer, its SHA-256 and system requirements
- [Questions](${md("/faq/")}): price, privacy, Mac and Linux, antivirus warnings, updates
- [Privacy](${md("/privacy/")}): everything the app and this site send over the internet
- [About](${md("/about/")}): who makes ${APP_NAME} and why
- [Contact](${md("/contact/")}): email, bug reports and security reports
- [Legal notice](${md("/legal/")}): the company that publishes ${APP_NAME}

## Tools

${groups.join("\n")}
## Optional

- [Source code](${REPO}): the app, on GitHub
- [Release notes](${REPO}/releases): every version and what changed
- [Version feed](${SITE}/latest.json): the latest version, as the app reads it
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
