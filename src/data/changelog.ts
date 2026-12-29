// What each version brought, newest first. The first entry also feeds
// /latest.json, which the app reads once a day to show its "new version" note.
import type { Lang } from "./tools";

export interface Release {
  version: string;
  date: string;
  /** One line, shown in the app's notification too. */
  summary: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export const RELEASES: Release[] = [
  {
    version: "1.3.2",
    date: "2026-12-29",
    summary: {
      en: "Better text reading (OCR) on cards, shaded pages and turned pages.",
      ro: "Citire mai bună a textului (OCR) pe carduri, pagini cu umbre și pagini întoarse.",
    },
    items: {
      en: [
        "Text on patterned, coloured or shaded backgrounds, such as cards and photographed pages, is read much better",
        "Pages scanned upside down or sideways are recognised more reliably",
        "The language of short documents is recognised more often, so accented letters come out right",
      ],
      ro: [
        "Textul de pe fundaluri cu model, colorate sau umbrite, cum sunt cardurile și paginile fotografiate, se citește mult mai bine",
        "Paginile scanate invers sau pe o parte sunt recunoscute mai sigur",
        "Limba documentelor scurte e recunoscută mai des, așa că literele cu diacritice ies corect",
      ],
    },
  },
  {
    version: "1.3.1",
    date: "2026-12-29",
    summary: {
      en: "Fixes across the tools: safer redaction, files in the right order, PDF forms that stay fillable and more.",
      ro: "Reparații în mai multe unelte: acoperire mai sigură a datelor, fișiere în ordinea corectă, formulare PDF care rămân completabile și altele.",
    },
    items: {
      en: [
        "Redact PDF also removes words from form fields, notes, links, bookmarks and the title, and finds them when they are split over two lines. A protected PDF stays protected",
        "Remove hidden data leaves nothing behind in PDFs, photos and videos, and photos keep the right way up",
        "Files are added in the order of their names: scan, scan(1), scan(2) … scan(10)",
        "Merged PDFs keep their forms fillable, and their layers",
        "Joining different video or audio clips gives the right length",
        "Spreadsheets: phone numbers, codes and very large numbers stay exactly as they were",
        "Subtitles: the ones a video already has are kept, and WMV, FLV and OGV videos work too",
        "Trimming works for MPG, VOB and OGV, and more audio formats and qualities convert without errors",
        "Emoji in text placed on PDFs, and accented letters from old text files in Word to PDF",
        "Clearer messages for damaged files, wrong passwords, empty archives and recordings with no sound",
      ],
      ro: [
        "Acoperirea datelor în PDF șterge cuvintele și din câmpuri, note, linkuri, semne de carte și titlu și le găsește și când sunt rupte pe două rânduri. Un PDF cu parolă rămâne cu parolă",
        "Ștergerea datelor ascunse nu mai lasă urme în PDF-uri, poze și video, iar pozele rămân în poziția corectă",
        "Fișierele se adaugă în ordinea numelor: scan, scan(1), scan(2) … scan(10)",
        "PDF-urile unite își păstrează formularele completabile și straturile",
        "Unirea clipurilor video sau audio diferite dă durata corectă",
        "Tabele: numerele de telefon, codurile și numerele foarte mari rămân exact cum erau",
        "Subtitrări: cele pe care videoul le are deja se păstrează și merg și fișierele WMV, FLV și OGV",
        "Tăierea merge la MPG, VOB și OGV, iar mai multe formate și calități audio se convertesc fără erori",
        "Emoji în textul pus pe PDF-uri și litere cu diacritice din fișiere text vechi în Word în PDF",
        "Mesaje mai clare pentru fișiere deteriorate, parole greșite, arhive goale și înregistrări fără sunet",
      ],
    },
  },
  {
    version: "1.3.0",
    date: "2026-12-11",
    summary: {
      en: "PDF to Word for scans and image-only PDFs, a more exact text reader, and logs for support.",
      ro: "PDF în Word și pentru scanări și PDF-uri din imagini, un cititor de text mai exact și jurnale pentru suport.",
    },
    items: {
      en: [
        "PDF to Word now gives editable text for PDFs with no real text: scans, photographed pages, documents whose letters are drawn as shapes",
        "A new text reader for OCR and PDF to Word: the right letters in 12 languages (ă, ß, ł, é…), without adding a language to Windows. Downloaded once, the first time it's needed",
        "Table lines are no longer read as letters, numbers stay whole, and the language of a page is recognised by itself",
        "Pages that are photos stay photos in Word",
        "Export logs: Settings › Export logs, or Save details for support after an error, makes a ZIP to send with your message, without your file names",
        "Security updates of components (spreadsheet reading, JSON)",
      ],
      ro: [
        "PDF în Word dă acum text editabil și pentru PDF-uri fără text adevărat: scanări, pagini fotografiate, documente cu literele desenate",
        "Un cititor de text nou pentru OCR și PDF în Word: literele corecte în 12 limbi (ă, ß, ł, é…), fără să adaugi limba în Windows. Se descarcă o dată, prima oară când e nevoie de el",
        "Liniile tabelelor nu mai sunt citite ca litere, numerele rămân întregi, iar limba paginii e recunoscută singură",
        "Paginile care sunt poze rămân poze în Word",
        "Exportul jurnalelor: Setări › Exportă jurnalele sau Salvează detaliile pentru suport după o eroare face un ZIP de trimis cu mesajul tău, fără numele fișierelor tale",
        "Actualizări de securitate ale componentelor (citirea foilor de calcul, JSON)",
      ],
    },
  },
  {
    version: "1.2.0",
    date: "2026-11-18",
    summary: {
      en: "Nine new tools: fill and sign PDFs, QR codes with your logo, vocal remover, object eraser and more.",
      ro: "Nouă unelte noi: completezi și semnezi PDF-uri, coduri QR cu logo, separare voce, ștergere obiecte și altele.",
    },
    items: {
      en: [
        "Fill and sign PDF: form fields, a signature drawn, typed or from a photo, text, ticks and dates on the page",
        "Redact PDF: names, e-mails, phone numbers, IBANs and ID numbers removed from the file, not just covered",
        "QR codes: rounded or dot styles, gradients, your logo in the middle, each code checked before it is saved",
        "Erase objects from photos: paint over a passer-by or a wire and AI fills the place in, on your PC",
        "Vocals and instrumental: karaoke tracks or vocals alone, with AI on your PC",
        "Tempo and key: BPM, key and Camelot code for your songs, written as tags DJ programs read",
        "Crop video for TikTok, Reels, Shorts and Instagram, with a blurred background if you want; speed and sound too",
        "Voice recorder: record in the app, with noise reduction and an even volume",
        "Animation from pictures (GIF, WebP, MP4) and smaller GIFs",
        "Updates install over the older version without asking to uninstall it first",
      ],
      ro: [
        "Completare și semnare PDF: câmpurile formularului, semnătură desenată, scrisă sau dintr-o poză, text, bife și date pe pagină",
        "Acoperire date în PDF: nume, e-mailuri, telefoane, IBAN-uri și coduri numerice scoase din fișier, nu doar acoperite",
        "Coduri QR: forme rotunjite sau puncte, degradeuri, logoul tău în mijloc, fiecare cod verificat înainte de salvare",
        "Ștergere obiecte din poze: pictezi peste un trecător sau un fir și AI-ul umple locul, pe calculatorul tău",
        "Voce și instrumental: negativ pentru karaoke sau doar vocea, cu AI pe calculatorul tău",
        "Tempo și tonalitate: BPM, tonalitate și cod Camelot pentru melodii, scrise ca etichete pentru programele de DJ",
        "Decupare video pentru TikTok, Reels, Shorts și Instagram, cu fundal estompat dacă vrei; și viteza, și sunetul",
        "Înregistrare voce: înregistrezi în aplicație, cu reducerea zgomotului și volum egal",
        "Animație din poze (GIF, WebP, MP4) și GIF-uri mai mici",
        "Actualizările se instalează peste versiunea veche, fără să mai ceară dezinstalarea ei",
      ],
    },
  },
  {
    version: "1.1.0",
    date: "2026-11-18",
    summary: {
      en: "The app in 12 languages, natural voices for Text to speech, and safer handling of your files.",
      ro: "Aplicația în 12 limbi, voci naturale la Text în voce și grijă mai mare pentru fișierele tale.",
    },
    items: {
      en: [
        "The app in English, Romanian, German, Spanish, French, Italian, Portuguese, Polish, Turkish, Russian, Japanese and Chinese",
        "Text to speech: natural AI voices that run on your PC (English, Spanish, French, Italian, Portuguese, Hindi)",
        "Type or paste text in Text to speech, Markdown to PDF and HTML to PDF",
        "Originals are no longer deleted for good: on a drive without a Recycle Bin they stay where they are",
        "Every file of a selection in Explorer arrives, and the right-click menu is removed completely on uninstall",
        "Very large or damaged files get a clear message instead of stopping the tool",
        "Clearer screens: what the start button needs, why a file was skipped, where the results went",
      ],
      ro: [
        "Aplicația în engleză, română, germană, spaniolă, franceză, italiană, portugheză, poloneză, turcă, rusă, japoneză și chineză",
        "Text în voce: voci AI naturale care rulează pe PC-ul tău (engleză, spaniolă, franceză, italiană, portugheză, hindi)",
        "Scrii sau lipești text la Text în voce, Markdown în PDF și HTML în PDF",
        "Originalele nu se mai șterg definitiv: pe o unitate fără Coș de reciclare rămân pe loc",
        "Toate fișierele selectate în Explorer ajung în aplicație, iar meniul de click dreapta dispare complet la dezinstalare",
        "Fișierele foarte mari sau stricate primesc un mesaj clar, în loc să oprească unealta",
        "Ecrane mai clare: ce îi lipsește butonului de start, de ce s-a sărit un fișier, unde au ajuns rezultatele",
      ],
    },
  },
  {
    version: "1.0.0",
    date: "2026-11-18",
    summary: {
      en: "The first version: 44 tools for PDF, images, video, audio, documents and more.",
      ro: "Prima versiune: 44 de unelte pentru PDF, imagini, video, audio, documente și altele.",
    },
    items: {
      en: [
        "PDF: compress, to Word, Excel and PowerPoint, merge, split, pages, password, stamp, OCR, to images",
        "Images: compress, convert, resize, HEIC to JPG, AI upscale, remove background, RAW, AVIF, SVG, icons",
        "Video and audio: compress, convert, GIF, trim, merge, subtitles, to MP3, speech to text, text to speech",
        "Documents: Office, HTML and Markdown to PDF, tables, e-books, mail",
        "Archives, fonts, remove metadata, CAD and 3D",
        "Every tool has a number (ID:1 to ID:44), Explorer right-click menu, light and dark",
      ],
      ro: [
        "PDF: comprimare, în Word, Excel și PowerPoint, unire, împărțire, pagini, parolă, ștampilă, OCR, în imagini",
        "Imagini: comprimare, conversie, redimensionare, HEIC în JPG, mărire AI, eliminare fundal, RAW, AVIF, SVG, iconițe",
        "Video și audio: comprimare, conversie, GIF, tăiere, unire, subtitrări, în MP3, vorbire în text, text în vorbire",
        "Documente: Office, HTML și Markdown în PDF, tabele, cărți electronice, e-mail",
        "Arhive, fonturi, eliminare metadate, CAD și 3D",
        "Fiecare unealtă are un număr (ID:1 până la ID:44), meniu în Explorer la click dreapta, temă luminoasă și întunecată",
      ],
    },
  },
];
