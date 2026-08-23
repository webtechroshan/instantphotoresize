/** Shared client-side helpers for the standalone tools. Nothing here touches the network. */

export type OutputFormat = "jpeg" | "png" | "webp";

export const MIME: Record<OutputFormat, string> = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export const EXT: Record<OutputFormat, string> = { jpeg: "jpg", png: "png", webp: "webp" };

export function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality?: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Export failed."))),
      mime,
      quality,
    );
  });
}

const IMAGE_URLS = new WeakMap<HTMLImageElement, string>();

/**
 * Decodes a blob into an image element whose `src` stays usable, so the element can be
 * shown in the DOM as well as drawn to a canvas. Call releaseImage once it is no longer
 * displayed — revoking the URL immediately leaves any preview built from it blank.
 */
export function blobToImage(blob: Blob): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(blob);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      IMAGE_URLS.set(img, url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read this image."));
    };
    img.src = url;
  });
}

/** Frees the object URL behind an image returned by blobToImage. */
export function releaseImage(img: HTMLImageElement | null) {
  if (!img) return;
  const url = IMAGE_URLS.get(img);
  if (!url) return;
  IMAGE_URLS.delete(img);
  URL.revokeObjectURL(url);
}

export function newCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported in this browser.");
  ctx.imageSmoothingQuality = "high";
  return { canvas, ctx };
}

/**
 * Binary-searches encoder quality until the blob fits `maxKb`, then pads with a
 * JPEG comment segment when the form also enforces a minimum size.
 */
export async function encodeToTarget(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  maxKb?: number,
  minKb?: number,
): Promise<Blob> {
  const mime = MIME[format];
  if (format === "png") return padToMinKb(await canvasToBlob(canvas, mime), minKb, mime);

  let blob = await canvasToBlob(canvas, mime, 0.95);
  if (maxKb && blob.size / 1024 > maxKb) {
    let low = 0.05;
    let high = 0.95;
    for (let i = 0; i < 9; i++) {
      const mid = (low + high) / 2;
      const attempt = await canvasToBlob(canvas, mime, mid);
      if (attempt.size / 1024 > maxKb) {
        high = mid;
      } else {
        low = mid;
        blob = attempt;
      }
    }
    // Still too big at the lowest quality: shrink the pixels instead.
    let scale = 1;
    while (blob.size / 1024 > maxKb && scale > 0.25) {
      scale -= 0.15;
      const { canvas: small, ctx } = newCanvas(canvas.width * scale, canvas.height * scale);
      ctx.drawImage(canvas, 0, 0, small.width, small.height);
      blob = await canvasToBlob(small, mime, 0.7);
    }
  }
  return padToMinKb(blob, minKb, mime);
}

/** Appends filler inside a JPEG comment segment so the file reaches a minimum size. */
export async function padToMinKb(blob: Blob, minKb: number | undefined, mime: string) {
  const minBytes = (minKb ?? 0) * 1024;
  if (!minBytes || blob.size >= minBytes || mime !== "image/jpeg") return blob;

  const buffer = await blob.arrayBuffer();
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let remaining = minBytes - blob.size + 64;
  while (remaining > 0) {
    const payload = Math.min(remaining, 65531);
    const segment = new Uint8Array(new ArrayBuffer(payload + 4));
    segment[0] = 0xff;
    segment[1] = 0xfe;
    segment[2] = ((payload + 2) >> 8) & 0xff;
    segment[3] = (payload + 2) & 0xff;
    segment.fill(0x20, 4);
    chunks.push(segment);
    remaining -= payload + 4;
  }
  return new Blob([buffer.slice(0, 2), ...chunks, buffer.slice(2)], { type: mime });
}

/** Rewrites the JFIF density fields so print shops see the right DPI. */
export async function setJpegDpi(blob: Blob, dpi: number): Promise<Blob> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  // APP0/JFIF header: units at offset 13, X/Y density at 14..17.
  if (bytes[2] === 0xff && bytes[3] === 0xe0) {
    bytes[13] = 1; // dots per inch
    bytes[14] = (dpi >> 8) & 0xff;
    bytes[15] = dpi & 0xff;
    bytes[16] = (dpi >> 8) & 0xff;
    bytes[17] = dpi & 0xff;
  }
  return new Blob([bytes.buffer as ArrayBuffer], { type: "image/jpeg" });
}

export interface Adjustments {
  rotation: number;
  brightness: number;
  contrast: number;
  grayscale: boolean;
}

export const NO_ADJUSTMENTS: Adjustments = {
  rotation: 0,
  brightness: 100,
  contrast: 100,
  grayscale: false,
};

/** Draws the source rotated in 90° steps with brightness/contrast/grayscale applied. */
export function drawAdjusted(img: CanvasImageSource, w: number, h: number, adj: Adjustments) {
  const quarter = ((adj.rotation % 360) + 360) % 360;
  const swap = quarter === 90 || quarter === 270;
  const { canvas, ctx } = newCanvas(swap ? h : w, swap ? w : h);

  const filters: string[] = [];
  if (adj.brightness !== 100) filters.push(`brightness(${adj.brightness}%)`);
  if (adj.contrast !== 100) filters.push(`contrast(${adj.contrast}%)`);
  if (adj.grayscale) filters.push("grayscale(100%)");
  ctx.filter = filters.join(" ") || "none";

  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((quarter * Math.PI) / 180);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.filter = "none";
  return canvas;
}

/**
 * Removes a plain background by flooding from the border: pixels reachable from the
 * edges whose colour stays close to the sampled corner colour are replaced. Good
 * enough for the plain-wall photos exam portals expect, and it runs on-device.
 */
export function replaceBackground(
  canvas: HTMLCanvasElement,
  replacement: string,
  tolerance: number,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;
  const image = ctx.getImageData(0, 0, width, height);
  const px = image.data;

  const corners = [0, (width - 1) * 4, (height - 1) * width * 4, (width * height - 1) * 4];
  const seed = corners.reduce(
    (acc, i) => [acc[0] + px[i], acc[1] + px[i + 1], acc[2] + px[i + 2]],
    [0, 0, 0],
  ).map((v) => v / corners.length);

  const target = hexToRgb(replacement);
  const visited = new Uint8Array(width * height);
  const stack: number[] = [];
  for (let x = 0; x < width; x++) {
    stack.push(x, (height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    stack.push(y * width, y * width + width - 1);
  }

  const limit = tolerance * tolerance * 3;
  while (stack.length) {
    const p = stack.pop() as number;
    if (visited[p]) continue;
    visited[p] = 1;
    const i = p * 4;
    const d =
      (px[i] - seed[0]) ** 2 + (px[i + 1] - seed[1]) ** 2 + (px[i + 2] - seed[2]) ** 2;
    if (d > limit) continue;
    px[i] = target.r;
    px[i + 1] = target.g;
    px[i + 2] = target.b;
    const x = p % width;
    const y = (p / width) | 0;
    if (x > 0) stack.push(p - 1);
    if (x < width - 1) stack.push(p + 1);
    if (y > 0) stack.push(p - width);
    if (y < height - 1) stack.push(p + width);
  }
  ctx.putImageData(image, 0, 0);
}

/** Scanner look: adaptive-ish threshold that keeps text crisp and the paper white. */
export function scanEffect(canvas: HTMLCanvasElement, strength: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const px = image.data;
  const luma = new Float32Array(canvas.width * canvas.height);
  for (let i = 0, p = 0; i < px.length; i += 4, p++) {
    luma[p] = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
  }

  // Local mean over a coarse grid approximates page illumination.
  const block = Math.max(8, Math.round(Math.min(canvas.width, canvas.height) / 24));
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const p = y * canvas.width + x;
      let sum = 0;
      let count = 0;
      for (let dy = -block; dy <= block; dy += block) {
        for (let dx = -block; dx <= block; dx += block) {
          const nx = Math.min(canvas.width - 1, Math.max(0, x + dx));
          const ny = Math.min(canvas.height - 1, Math.max(0, y + dy));
          sum += luma[ny * canvas.width + nx];
          count++;
        }
      }
      const mean = sum / count;
      const value = luma[p] > mean - strength ? 255 : Math.max(0, luma[p] - 30);
      const i = p * 4;
      px[i] = px[i + 1] = px[i + 2] = value;
    }
  }
  ctx.putImageData(image, 0, 0);
}

export const MM_PER_INCH = 25.4;

export function mmToPx(mm: number, dpi: number) {
  return Math.round((mm / MM_PER_INCH) * dpi);
}

export interface SheetOptions {
  paperWidthMm: number;
  paperHeightMm: number;
  cellWidthMm: number;
  cellHeightMm: number;
  copies: number;
  dpi: number;
  gapMm: number;
  marginMm: number;
  guides: boolean;
  landscape: boolean;
}

export interface SheetResult {
  canvas: HTMLCanvasElement;
  placed: number;
  capacity: number;
  columns: number;
  rows: number;
}

/**
 * How many cells fit along one edge. The preferred layout keeps the cutting margin and
 * gap, but when dropping them buys another row or column the tighter layout wins — a
 * 2 inch cell on 4 inch paper fits twice with no spacing and once with it.
 */
function fitCount(span: number, cell: number, gap: number, margin: number) {
  const spaced = Math.floor((span - margin * 2 + gap) / (cell + gap));
  const tight = Math.floor(span / cell);
  return Math.max(1, spaced, tight);
}

/** The gap actually available between cells once the chosen count has to fit the paper. */
function spacing(span: number, cell: number, count: number, gap: number) {
  if (count < 2) return 0;
  return Math.max(0, Math.min(gap, Math.floor((span - count * cell) / (count - 1))));
}

/** How many cells of this size the paper holds, so the UI can say so before building. */
export function sheetCapacity(o: {
  paperWidthMm: number;
  paperHeightMm: number;
  cellWidthMm: number;
  cellHeightMm: number;
  dpi: number;
  gapMm: number;
  marginMm: number;
}) {
  const gap = mmToPx(o.gapMm, o.dpi);
  const margin = mmToPx(o.marginMm, o.dpi);
  const columns = fitCount(mmToPx(o.paperWidthMm, o.dpi), mmToPx(o.cellWidthMm, o.dpi), gap, margin);
  const rows = fitCount(mmToPx(o.paperHeightMm, o.dpi), mmToPx(o.cellHeightMm, o.dpi), gap, margin);
  return { columns, rows, capacity: columns * rows };
}

/**
 * Tiles one photo across a print sheet at true physical size. Cells are cover-fitted
 * so a face is never squashed, and thin cut guides are drawn outside the image area.
 */
export function buildSheet(img: CanvasImageSource, source: { width: number; height: number }, o: SheetOptions): SheetResult {
  const paperW = o.landscape ? o.paperHeightMm : o.paperWidthMm;
  const paperH = o.landscape ? o.paperWidthMm : o.paperHeightMm;
  const sheetW = mmToPx(paperW, o.dpi);
  const sheetH = mmToPx(paperH, o.dpi);
  const cellW = mmToPx(o.cellWidthMm, o.dpi);
  const cellH = mmToPx(o.cellHeightMm, o.dpi);
  const gap = mmToPx(o.gapMm, o.dpi);
  const margin = mmToPx(o.marginMm, o.dpi);

  const columns = fitCount(sheetW, cellW, gap, margin);
  const rows = fitCount(sheetH, cellH, gap, margin);
  const capacity = columns * rows;
  const placed = Math.max(1, Math.min(o.copies, capacity));
  const gapX = spacing(sheetW, cellW, columns, gap);
  const gapY = spacing(sheetH, cellH, rows, gap);

  const { canvas, ctx } = newCanvas(sheetW, sheetH);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, sheetW, sheetH);

  const usedColumns = Math.min(columns, placed);
  const usedRows = Math.ceil(placed / columns);
  const blockW = usedColumns * cellW + (usedColumns - 1) * gapX;
  const blockH = usedRows * cellH + (usedRows - 1) * gapY;
  const originX = Math.max(0, (sheetW - blockW) / 2);
  const originY = Math.max(0, (sheetH - blockH) / 2);

  const scale = Math.max(cellW / source.width, cellH / source.height);
  const drawW = source.width * scale;
  const drawH = source.height * scale;

  for (let i = 0; i < placed; i++) {
    const x = originX + (i % columns) * (cellW + gapX);
    const y = originY + Math.floor(i / columns) * (cellH + gapY);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, cellW, cellH);
    ctx.clip();
    ctx.drawImage(img, x - (drawW - cellW) / 2, y - (drawH - cellH) / 2, drawW, drawH);
    ctx.restore();
    if (o.guides) {
      ctx.strokeStyle = "#b4b4b4";
      ctx.lineWidth = Math.max(1, Math.round(o.dpi / 300));
      ctx.strokeRect(x + 0.5, y + 0.5, cellW, cellH);
    }
  }

  return { canvas, placed, capacity, columns, rows };
}

export function hexToRgb(hex: string) {
  const value = hex.replace("#", "");
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

export function formatBytes(bytes: number) {
  const kb = bytes / 1024;
  if (kb < 1024) return kb < 10 ? `${kb.toFixed(1)} KB` : `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Keeps entry names unique inside one archive. Two sources named photo.jpg and photo.webp
 * otherwise produce the same output name and the second entry overwrites the first.
 */
function uniqueEntryName(name: string, used: Set<string>) {
  if (!used.has(name)) {
    used.add(name);
    return name;
  }
  const dot = name.lastIndexOf(".");
  const stem = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : "";
  let n = 2;
  while (used.has(`${stem}-${n}${ext}`)) n += 1;
  const next = `${stem}-${n}${ext}`;
  used.add(next);
  return next;
}

/** Minimal store-only ZIP writer, so batch downloads need no extra dependency. */
export async function zip(files: { name: string; blob: Blob }[]): Promise<Blob> {
  const encoder = new TextEncoder();
  const chunks: BlobPart[] = [];
  const central: Uint8Array<ArrayBuffer>[] = [];
  const used = new Set<string>();
  let offset = 0;

  for (const file of files) {
    const name = encoder.encode(uniqueEntryName(file.name, used));
    const data = new Uint8Array(await file.blob.arrayBuffer());
    const crc = crc32(data);

    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(8, 0, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    chunks.push(local.buffer, name, data);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    entry.setUint16(6, 20, true);
    entry.setUint32(16, crc, true);
    entry.setUint32(20, data.length, true);
    entry.setUint32(24, data.length, true);
    entry.setUint16(28, name.length, true);
    entry.setUint32(42, offset, true);
    central.push(new Uint8Array(entry.buffer), name);

    offset += 30 + name.length + data.length;
  }

  const centralSize = central.reduce((sum, part) => sum + part.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);

  return new Blob([...chunks, ...central, end.buffer], { type: "application/zip" });
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(data: Uint8Array) {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) crc = CRC_TABLE[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}
