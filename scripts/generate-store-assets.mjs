// Renders the Play Store icon and feature graphic from the brand mark.
// Usage: node scripts/generate-store-assets.mjs
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "store");

const mark = await readFile(join(root, "src/app/icon.svg"), "utf8");
const glyphs = mark
  .replace(/^[\s\S]*?<rect[^>]*\/>/, "")
  .replace("</svg>", "")
  .trim();

const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="512" height="512">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2563eb"/>
      <stop offset="100%" stop-color="#0ea5e9"/>
    </linearGradient>
  </defs>
  <rect width="48" height="48" fill="url(#g)"/>
  ${glyphs}
</svg>`;

const feature = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="500" viewBox="0 0 1024 500">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b1220"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2563eb"/>
      <stop offset="100%" stop-color="#0ea5e9"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="500" fill="url(#bg)"/>
  <circle cx="900" cy="90" r="220" fill="#ffffff" opacity="0.05"/>
  <g transform="translate(72,160) scale(3.1)">
    <rect width="48" height="48" rx="11" fill="url(#g)"/>
    ${glyphs}
  </g>
  <g font-family="DejaVu Sans, sans-serif" fill="#ffffff">
    <text x="260" y="205" font-size="62" font-weight="bold">Instant Photo Resize</text>
    <text x="262" y="262" font-size="31" opacity="0.85">Exam photo &amp; signature in exact px and KB</text>
    <text x="262" y="330" font-size="26" opacity="0.7">Passport size · Signature · PDF · 46 exam presets</text>
    <text x="262" y="374" font-size="26" opacity="0.7">Works offline — your photos never leave the phone</text>
  </g>
</svg>`;

await mkdir(out, { recursive: true });
await writeFile(join(out, "feature-graphic.svg"), feature);

await sharp(Buffer.from(icon)).png().toFile(join(out, "icon-512.png"));
await sharp(Buffer.from(feature)).png().toFile(join(out, "feature-graphic-1024x500.png"));

console.log("Wrote store/icon-512.png and store/feature-graphic-1024x500.png");
