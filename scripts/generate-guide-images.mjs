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

const cells = () => {
  let out = "";
  const w = 106;
  const h = 136;
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      const x = 70 + col * (w + 10);
      const y = 80 + row * (h + 12);
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f8fafc" stroke="${LINE}"/>`;
      out += bust(x + w / 2, y + h / 2 - 24, 0.5, 34);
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
<text x="24" y="34" class="t">8 passport photos on one 4 × 6 inch print at 300 DPI</text>
<rect x="50" y="60" width="520" height="330" fill="#ffffff" stroke="${INK}" stroke-width="2"/>
${cells()}
<text x="310" y="418" text-anchor="middle" class="s">4 × 6 in (1200 × 1800 px) · 8 copies of 35 × 45 mm · cut marks at every corner</text>`,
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

console.log("Wrote guide diagrams to public/guides/");
