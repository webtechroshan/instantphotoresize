/**
 * Generates the diagrams used inside guide articles.
 * Run: node scripts/generate-guide-images.mjs
 * Drawings only — no photographs of real people, which would be a licensing and privacy problem.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "guides");
mkdirSync(OUT, { recursive: true });

const BLUE = "#2563eb";
const INK = "#0f172a";
const MUTED = "#64748b";
const LINE = "#cbd5e1";
const RED = "#dc2626";
const GREEN = "#16a34a";

const svg = (width, height, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">
<style>
text{font-family:Inter,Segoe UI,system-ui,sans-serif}
.t{fill:${INK};font-size:15px;font-weight:600}
.s{fill:${MUTED};font-size:13px}
.k{fill:${BLUE};font-size:13px;font-weight:600}
.bad{fill:${RED};font-size:13px;font-weight:600}
.good{fill:${GREEN};font-size:13px;font-weight:600}
</style>
<rect width="${width}" height="${height}" fill="#ffffff"/>
${body}
</svg>`;

/** A simple head-and-shoulders outline, so the framing diagrams have something to frame. */
const bust = (x, y, scale = 1, headR = 34) => `
<g transform="translate(${x} ${y}) scale(${scale})">
  <path d="M-72 120 C-72 66 -34 44 0 44 C34 44 72 66 72 120 Z" fill="#dbeafe" stroke="${LINE}"/>
  <circle cx="0" cy="0" r="${headR}" fill="#eff6ff" stroke="${LINE}"/>
  <circle cx="-12" cy="-6" r="3" fill="${MUTED}"/>
  <circle cx="12" cy="-6" r="3" fill="${MUTED}"/>
  <path d="M-11 16 Q0 22 11 16" stroke="${MUTED}" fill="none" stroke-width="2" stroke-linecap="round"/>
</g>`;

/** Frames the bust and clips it, the way a real crop box does. */
const panel = (id, x, y, w, h, stroke, bustSvg, lines, cls) => `
<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f8fafc"/>
<g clip-path="url(#${id})">${bustSvg}</g>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${stroke}" stroke-width="2.5" rx="4"/>
${lines
  .map(
    (line, index) =>
      `<text x="${x + w / 2}" y="${y + h + 24 + index * 19}" text-anchor="middle" class="${
        index === 0 ? cls : "s"
      }">${line}</text>`,
  )
  .join("\n")}`;

writeFileSync(
  join(OUT, "crop-framing.svg"),
  svg(
    900,
    390,
    `
<text x="24" y="34" class="t">Framing a form photograph: three attempts, one correct</text>
${panel("c1", 60, 60, 200, 250, RED, bust(160, 148, 0.6, 34), [
  "Too far away",
  "head fills a third of the frame",
], "bad")}
${panel("c2", 350, 60, 200, 250, RED, bust(450, 150, 1.6, 34), [
  "Too close",
  "crown and chin are cut off",
], "bad")}
${panel("c3", 640, 60, 200, 250, GREEN, `${bust(740, 148, 1.05, 34)}
  <line x1="640" y1="148" x2="840" y2="148" stroke="${GREEN}" stroke-dasharray="5 4"/>`, [
  "Correct",
  "head 70–80% of the height,",
  "eyes above the middle line",
], "good")}`,
  ),
);

writeFileSync(
  join(OUT, "head-height-guide.svg"),
  svg(
    820,
    380,
    `
<text x="24" y="34" class="t">Head height and eye line on a 35 × 45 mm photograph</text>
<rect x="60" y="60" width="233" height="300" fill="#f8fafc" stroke="${LINE}" stroke-width="2"/>
${bust(176, 175, 1.05, 40)}
<line x1="60" y1="96" x2="293" y2="96" stroke="${BLUE}" stroke-dasharray="6 4"/>
<line x1="60" y1="300" x2="293" y2="300" stroke="${BLUE}" stroke-dasharray="6 4"/>
<line x1="315" y1="96" x2="315" y2="300" stroke="${BLUE}" stroke-width="2"/>
<path d="M315 96 l-5 9 h10 z" fill="${BLUE}"/><path d="M315 300 l-5 -9 h10 z" fill="${BLUE}"/>
<text x="330" y="190" class="k">Head 32–36 mm</text>
<text x="330" y="210" class="s">crown of hair to bottom of chin</text>
<line x1="60" y1="170" x2="293" y2="170" stroke="${GREEN}" stroke-dasharray="6 4"/>
<text x="330" y="150" class="good">Eye line 26–30 mm from the bottom</text>
<text x="176" y="378" text-anchor="middle" class="s">35 mm wide</text>
<text x="500" y="264" class="s">Margins: leave 3–5 mm above the hair and</text>
<text x="500" y="284" class="s">keep both shoulders inside the frame.</text>
<text x="500" y="312" class="s">Background plain white or light grey,</text>
<text x="500" y="332" class="s">no shadow behind the head.</text>`,
  ),
);

writeFileSync(
  join(OUT, "kb-vs-pixels.svg"),
  svg(
    880,
    340,
    `
<text x="24" y="34" class="t">Two different limits: pixel size and file size</text>
<rect x="40" y="60" width="360" height="230" rx="10" fill="#f8fafc" stroke="${LINE}"/>
<text x="60" y="90" class="k">Pixel size — the shape</text>
<rect x="60" y="106" width="120" height="138" fill="#dbeafe" stroke="${BLUE}"/>
<text x="120" y="262" text-anchor="middle" class="s">200 × 230 px</text>
<text x="200" y="140" class="s">Fixed by the form.</text>
<text x="200" y="160" class="s">Crop to this ratio,</text>
<text x="200" y="180" class="s">never stretch to it.</text>
<rect x="480" y="60" width="360" height="230" rx="10" fill="#f8fafc" stroke="${LINE}"/>
<text x="500" y="90" class="k">File size — the weight</text>
<rect x="500" y="112" width="300" height="26" rx="6" fill="#e2e8f0"/>
<rect x="500" y="112" width="60" height="26" rx="6" fill="${RED}"/>
<text x="570" y="131" class="bad">8 KB — under the 20 KB floor</text>
<rect x="500" y="160" width="300" height="26" rx="6" fill="#e2e8f0"/>
<rect x="500" y="160" width="150" height="26" rx="6" fill="${GREEN}"/>
<text x="660" y="179" class="good">34 KB — inside 20–50 KB</text>
<rect x="500" y="208" width="300" height="26" rx="6" fill="#e2e8f0"/>
<rect x="500" y="208" width="300" height="26" rx="6" fill="${RED}"/>
<text x="500" y="256" class="s">2.4 MB straight from the phone — rejected</text>
<text x="40" y="322" class="s">Reduce the pixels first, then let JPEG quality bring the KB down. Compression alone makes the face blotchy.</text>`,
  ),
);

writeFileSync(
  join(OUT, "dpi-conversion.svg"),
  svg(
    860,
    320,
    `
<text x="24" y="34" class="t">Turning millimetres into pixels: pixels = mm ÷ 25.4 × DPI</text>
<rect x="40" y="60" width="780" height="60" rx="10" fill="#eff6ff" stroke="${BLUE}"/>
<text x="60" y="98" class="k">35 mm ÷ 25.4 = 1.378 inch × 300 DPI = 413 pixels</text>
<g>
  <rect x="40" y="150" width="240" height="120" rx="8" fill="#f8fafc" stroke="${LINE}"/>
  <text x="60" y="180" class="k">200 DPI</text>
  <text x="60" y="206" class="s">35 × 45 mm → 276 × 354 px</text>
  <text x="60" y="230" class="s">Small file, fine for upload</text>
  <text x="60" y="254" class="s">Not ideal for printing</text>
</g>
<g>
  <rect x="310" y="150" width="240" height="120" rx="8" fill="#f0fdf4" stroke="${GREEN}"/>
  <text x="330" y="180" class="good">300 DPI — the safe default</text>
  <text x="330" y="206" class="s">35 × 45 mm → 413 × 531 px</text>
  <text x="330" y="230" class="s">Accepted by most portals</text>
  <text x="330" y="254" class="s">Prints sharply at actual size</text>
</g>
<g>
  <rect x="580" y="150" width="240" height="120" rx="8" fill="#f8fafc" stroke="${LINE}"/>
  <text x="600" y="180" class="k">600 DPI</text>
  <text x="600" y="206" class="s">35 × 45 mm → 827 × 1063 px</text>
  <text x="600" y="230" class="s">Print-shop quality</text>
  <text x="600" y="254" class="s">Hard to keep under 50 KB</text>
</g>
<text x="40" y="300" class="s">DPI is only metadata inside the file — it changes nothing on screen, but a portal that reads it will check it.</text>`,
  ),
);

/** Two columns by three rows is what 35 x 45 mm actually allows on 4 x 6 inch paper. */
const cells = () => {
  let out = "";
  const w = 83;
  const h = 106;
  const gap = 5;
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 2; col += 1) {
      const x = 85 + col * (w + gap);
      const y = 76 + row * (h + gap);
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f8fafc" stroke="${LINE}"/>`;
      out += bust(x + w / 2, y + h / 2 - 18, 0.38, 26);
      out += `<line x1="${x - 6}" y1="${y}" x2="${x - 1}" y2="${y}" stroke="${MUTED}"/>`;
      out += `<line x1="${x}" y1="${y - 6}" x2="${x}" y2="${y - 1}" stroke="${MUTED}"/>`;
    }
  }
  return out;
};

writeFileSync(
  join(OUT, "print-sheet-4x6.svg"),
  svg(
    620,
    440,
    `
<text x="24" y="34" class="t">6 passport photos on one 4 × 6 inch print at 300 DPI</text>
<rect x="50" y="60" width="240" height="360" fill="#ffffff" stroke="${INK}" stroke-width="2"/>
${cells()}
<text x="330" y="96" class="k">Why six and not eight</text>
<text x="330" y="124" class="s">4 × 6 in is 101.6 × 152.4 mm.</text>
<text x="330" y="148" class="s">35 mm wide fits twice across (70 mm),</text>
<text x="330" y="172" class="s">45 mm tall fits three times down (135 mm).</text>
<text x="330" y="196" class="s">A third column would need 105 mm.</text>
<text x="330" y="234" class="k">Want more per print?</text>
<text x="330" y="262" class="s">A4 holds 36 of the same photo.</text>
<text x="330" y="286" class="s">35 × 35 mm studio size fits eight on 4 × 6.</text>
<text x="170" y="438" text-anchor="middle" class="s">1200 × 1800 px · cut marks at every corner</text>`,
  ),
);

writeFileSync(
  join(OUT, "signature-cleanup.svg"),
  svg(
    860,
    280,
    `
<text x="24" y="34" class="t">Photographed signature, before and after cleaning</text>
<g>
  <rect x="40" y="60" width="360" height="150" fill="#e7e0d2" stroke="${LINE}"/>
  <rect x="40" y="60" width="360" height="150" fill="#00000010"/>
  <path d="M80 160 C120 100 150 190 190 130 C220 90 250 170 300 120 C330 92 350 140 370 128" stroke="#4b5563" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.75"/>
  <text x="220" y="234" text-anchor="middle" class="bad">Grey paper, uneven shadow, faint ink</text>
</g>
<g>
  <rect x="460" y="60" width="360" height="150" fill="#ffffff" stroke="${LINE}"/>
  <path d="M500 160 C540 100 570 190 610 130 C640 90 670 170 720 120 C750 92 770 140 790 128" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <text x="640" y="234" text-anchor="middle" class="good">Background dropped, ink darkened, edges trimmed</text>
</g>`,
  ),
);

const page = (x, y, w, h, fill, label, sub, cls, blur = 0) => `
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${LINE}"/>
${blur > 0 ? `<defs><filter id="b${x}"><feGaussianBlur stdDeviation="${blur}"/></filter></defs>` : ""}
<g${blur > 0 ? ` filter="url(#b${x})"` : ""}>
${[0, 1, 2, 3, 4, 5]
  .map(
    (row) =>
      `<rect x="${x + 16}" y="${y + 22 + row * 18}" width="${w - 32 - (row % 3) * 26}" height="7" rx="3" fill="#64748b" opacity="0.8"/>`,
  )
  .join("\n")}
</g>
<text x="${x + w / 2}" y="${y + h + 26}" text-anchor="middle" class="${cls}">${label}</text>
<text x="${x + w / 2}" y="${y + h + 45}" text-anchor="middle" class="s">${sub}</text>`;

writeFileSync(
  join(OUT, "pdf-compression.svg"),
  svg(
    880,
    330,
    `
<text x="24" y="34" class="t">The same scanned certificate at three scanner settings</text>
<text x="24" y="56" class="s">Only the middle setting is both accepted and readable</text>
${page(50, 80, 200, 140, "#fdf2f2", "600 DPI colour · 8.4 MB", "Rejected: over every portal limit", "bad")}
${page(330, 80, 200, 140, "#f0f9ff", "200 DPI greyscale · 240 KB", "Accepted and fully legible", "good")}
${page(610, 80, 200, 140, "#f8fafc", "72 DPI greyscale · 40 KB", "Small, but the small print is unreadable", "bad", 2.4)}
<text x="440" y="300" text-anchor="middle" class="k">Reduce DPI and colour first — only then reduce JPEG quality</text>`,
  ),
);

writeFileSync(
  join(OUT, "local-vs-server.svg"),
  svg(
    880,
    320,
    `
<text x="24" y="34" class="t">Where your photograph actually goes</text>
<g>
  <rect x="40" y="70" width="360" height="170" rx="10" fill="#f0fdf4" stroke="${GREEN}" stroke-width="2"/>
  <text x="220" y="100" text-anchor="middle" class="good">Processed on your device</text>
  <rect x="80" y="120" width="120" height="80" rx="8" fill="#ffffff" stroke="${LINE}"/>
  <text x="140" y="165" text-anchor="middle" class="s">Your phone</text>
  <path d="M212 160 h44" stroke="${GREEN}" stroke-width="2.5" stroke-dasharray="6 5"/>
  <path d="M256 160 l-9 -6 v12 z" fill="${GREEN}"/>
  <rect x="262" y="120" width="98" height="80" rx="8" fill="#ffffff" stroke="${LINE}"/>
  <text x="311" y="158" text-anchor="middle" class="s">Resized</text>
  <text x="311" y="176" text-anchor="middle" class="s">file</text>
  <text x="220" y="266" text-anchor="middle" class="s">Nothing leaves the device · works with the internet switched off</text>
</g>
<g>
  <rect x="480" y="70" width="360" height="170" rx="10" fill="#fef2f2" stroke="${RED}" stroke-width="2"/>
  <text x="660" y="100" text-anchor="middle" class="bad">Uploaded to a server</text>
  <rect x="512" y="120" width="104" height="80" rx="8" fill="#ffffff" stroke="${LINE}"/>
  <text x="564" y="165" text-anchor="middle" class="s">Your phone</text>
  <path d="M624 160 h60" stroke="${RED}" stroke-width="2.5"/>
  <path d="M684 160 l-9 -6 v12 z" fill="${RED}"/>
  <rect x="690" y="120" width="118" height="80" rx="8" fill="#ffffff" stroke="${LINE}"/>
  <text x="749" y="152" text-anchor="middle" class="s">Unknown</text>
  <text x="749" y="170" text-anchor="middle" class="s">server + logs</text>
  <text x="660" y="266" text-anchor="middle" class="s">Retention, access and deletion are promises you cannot verify</text>
</g>`,
  ),
);

const checklistRow = (y, label, detail) => `
<rect x="60" y="${y}" width="18" height="18" rx="4" fill="#ffffff" stroke="${BLUE}" stroke-width="2"/>
<path d="M64 ${y + 9} l4 5 l7 -9" stroke="${BLUE}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<text x="92" y="${y + 14}" class="t">${label}</text>
<text x="400" y="${y + 14}" class="s">${detail}</text>`;

writeFileSync(
  join(OUT, "document-checklist.svg"),
  svg(
    860,
    360,
    `
<text x="24" y="34" class="t">The file library to prepare once before the season starts</text>
<rect x="40" y="56" width="780" height="270" rx="12" fill="#f8fafc" stroke="${LINE}"/>
${checklistRow(80, "Photograph, full resolution", "Plain background, taken in the last 3–6 months")}
${checklistRow(120, "Photograph 35 × 45 mm at 300 DPI", "413 × 531 px, plus a square 600 × 600 px copy")}
${checklistRow(160, "Signature on white paper", "Cleaned: transparent PNG and white-background JPEG")}
${checklistRow(200, "Thumb impression", "Blue or black pad, pressed once, cropped tight")}
${checklistRow(240, "Certificates as single PDFs", "Class 10, 12, degree, category — each under 300 KB")}
${checklistRow(280, "Identity document", "Front and back joined into one image")}
<text x="430" y="348" text-anchor="middle" class="k">Keep the originals: the admit card and verification stages ask for the same files</text>`,
  ),
);

console.log("Wrote guide diagrams to public/guides/");
