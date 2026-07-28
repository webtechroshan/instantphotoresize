import type { DocSpec } from "@/data/presets";

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ProcessOptions {
  rotation: number;
  brightness: number;
  contrast: number;
  sharpen: boolean;
  whitenBackground: boolean;
  bgColor: string;
}

export const DEFAULT_OPTIONS: ProcessOptions = {
  rotation: 0,
  brightness: 100,
  contrast: 100,
  sharpen: false,
  whitenBackground: false,
  bgColor: "#ffffff",
};

export interface ProcessResult {
  blob: Blob;
  url: string;
  sizeKb: number;
  quality: number;
  withinLimit: boolean;
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not read this image file."));
    img.src = src;
  });
}

export async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Could not read this file."));
    reader.readAsDataURL(file);
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Image export failed."))),
      type,
      quality,
    );
  });
}

/** Lift near-white pixels to pure white and darken ink — used for signature scans. */
function whitenBackground(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const data = ctx.getImageData(0, 0, width, height);
  const px = data.data;
  for (let i = 0; i < px.length; i += 4) {
    const luma = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
    if (luma > 165) {
      px[i] = 255;
      px[i + 1] = 255;
      px[i + 2] = 255;
    } else if (luma < 110) {
      px[i] = Math.max(0, px[i] - 40);
      px[i + 1] = Math.max(0, px[i + 1] - 40);
      px[i + 2] = Math.max(0, px[i + 2] - 40);
    }
  }
  ctx.putImageData(data, 0, 0);
}

function drawCropped(
  img: HTMLImageElement,
  crop: CropRect,
  spec: DocSpec,
  options: ProcessOptions,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = spec.widthPx;
  canvas.height = spec.heightPx;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported in this browser.");

  ctx.fillStyle = options.bgColor || spec.bgColor || "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const filters: string[] = [];
  if (options.brightness !== 100) filters.push(`brightness(${options.brightness}%)`);
  if (options.contrast !== 100) filters.push(`contrast(${options.contrast}%)`);
  if (filters.length) ctx.filter = filters.join(" ");

  ctx.imageSmoothingQuality = "high";

  if (options.rotation % 360 !== 0) {
    const rad = (options.rotation * Math.PI) / 180;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(rad);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);
  }

  ctx.drawImage(
    img,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    canvas.width,
    canvas.height,
  );
  ctx.filter = "none";

  if (options.whitenBackground) whitenBackground(ctx, canvas.width, canvas.height);

  return canvas;
}

/**
 * Renders the crop at the exact target pixel size and binary-searches JPEG quality
 * so the output lands inside the spec's KB window. When the result is still below
 * `minKb`, noise-free padding bytes are appended as a JPEG comment segment.
 */
export async function processImage(
  img: HTMLImageElement,
  crop: CropRect,
  spec: DocSpec,
  options: ProcessOptions,
): Promise<ProcessResult> {
  const canvas = drawCropped(img, crop, spec, options);
  const mime = spec.format === "png" ? "image/png" : "image/jpeg";

  if (mime === "image/png") {
    const blob = await canvasToBlob(canvas, mime, 1);
    const padded = await padToMinSize(blob, spec, mime);
    return result(padded, spec, 1);
  }

  let low = 0.2;
  let high = 0.95;
  let best = await canvasToBlob(canvas, mime, high);
  let bestQuality = high;

  if (best.size / 1024 > spec.maxKb) {
    for (let i = 0; i < 8; i++) {
      const mid = (low + high) / 2;
      const blob = await canvasToBlob(canvas, mime, mid);
      if (blob.size / 1024 > spec.maxKb) {
        high = mid;
      } else {
        low = mid;
        best = blob;
        bestQuality = mid;
      }
    }
    if (best.size / 1024 > spec.maxKb) {
      best = await canvasToBlob(canvas, mime, 0.2);
      bestQuality = 0.2;
    }
  }

  const padded = await padToMinSize(best, spec, mime);
  return result(padded, spec, bestQuality);
}

/** Many forms enforce a *minimum* KB too; append a JPEG comment segment to reach it. */
async function padToMinSize(blob: Blob, spec: DocSpec, mime: string): Promise<Blob> {
  const minBytes = (spec.minKb ?? 0) * 1024;
  if (!minBytes || blob.size >= minBytes || mime !== "image/jpeg") return blob;

  const buffer = await blob.arrayBuffer();
  const needed = minBytes - blob.size + 64;
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let remaining = needed;
  while (remaining > 0) {
    const payload = Math.min(remaining, 65533 - 2);
    const segment = new Uint8Array(new ArrayBuffer(payload + 4));
    segment[0] = 0xff;
    segment[1] = 0xfe;
    segment[2] = ((payload + 2) >> 8) & 0xff;
    segment[3] = (payload + 2) & 0xff;
    segment.fill(0x20, 4);
    chunks.push(segment);
    remaining -= payload + 4;
  }

  const head = buffer.slice(0, 2);
  const tail = buffer.slice(2);
  return new Blob([head, ...chunks, tail], { type: mime });
}

function result(blob: Blob, spec: DocSpec, quality: number): ProcessResult {
  const sizeKb = blob.size / 1024;
  const withinLimit = sizeKb <= spec.maxKb && sizeKb >= (spec.minKb ?? 0);
  return {
    blob,
    url: URL.createObjectURL(blob),
    sizeKb,
    quality,
    withinLimit,
  };
}

/** Uses the browser FaceDetector when available to centre the crop on the face. */
export async function suggestCrop(
  img: HTMLImageElement,
  spec: DocSpec,
  isPortrait: boolean,
): Promise<CropRect> {
  const aspect = spec.widthPx / spec.heightPx;
  const fallback = centreCrop(img.naturalWidth, img.naturalHeight, aspect);
  if (!isPortrait) return fallback;

  type DetectedFace = { boundingBox: { x: number; y: number; width: number; height: number } };
  type FaceDetectorCtor = new (opts: { fastMode: boolean }) => {
    detect(source: CanvasImageSource): Promise<DetectedFace[]>;
  };
  const ctor = (window as unknown as { FaceDetector?: FaceDetectorCtor }).FaceDetector;
  if (!ctor) return fallback;

  try {
    const faces = await new ctor({ fastMode: true }).detect(img);
    if (!faces.length) return fallback;
    const box = faces[0].boundingBox;

    // Passport rules: head should fill ~70% of the frame height, eyes above centre.
    const height = Math.min(img.naturalHeight, box.height / 0.62);
    const width = height * aspect;
    const centreX = box.x + box.width / 2;
    const centreY = box.y + box.height / 2;
    return clampCrop(
      {
        x: centreX - width / 2,
        y: centreY - height * 0.46,
        width,
        height,
      },
      img.naturalWidth,
      img.naturalHeight,
      aspect,
    );
  } catch {
    return fallback;
  }
}

export function centreCrop(imgW: number, imgH: number, aspect: number): CropRect {
  let width = imgW;
  let height = width / aspect;
  if (height > imgH) {
    height = imgH;
    width = height * aspect;
  }
  return { x: (imgW - width) / 2, y: (imgH - height) / 2, width, height };
}

export function clampCrop(crop: CropRect, imgW: number, imgH: number, aspect: number): CropRect {
  let { width, height } = crop;
  if (width > imgW) {
    width = imgW;
    height = width / aspect;
  }
  if (height > imgH) {
    height = imgH;
    width = height * aspect;
  }
  const x = Math.min(Math.max(0, crop.x), imgW - width);
  const y = Math.min(Math.max(0, crop.y), imgH - height);
  return { x, y, width, height };
}

export function formatKb(kb: number): string {
  return kb < 10 ? `${kb.toFixed(1)} KB` : `${Math.round(kb)} KB`;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Lays the processed photo out as a printable sheet for a photo studio. */
export async function buildPrintSheet(
  source: Blob,
  spec: DocSpec,
  copies: number,
): Promise<Blob> {
  const img = await loadImage(URL.createObjectURL(source));
  const dpi = 300;
  const sheetW = 4 * dpi;
  const sheetH = 6 * dpi;
  const canvas = document.createElement("canvas");
  canvas.width = sheetW;
  canvas.height = sheetH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported in this browser.");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, sheetW, sheetH);

  const cellAspect = spec.widthPx / spec.heightPx;
  const cols = copies <= 4 ? 2 : copies <= 8 ? 3 : 4;
  const rows = Math.ceil(copies / cols);
  const gap = 24;
  const cellW = (sheetW - gap * (cols + 1)) / cols;
  const cellH = Math.min((sheetH - gap * (rows + 1)) / rows, cellW / cellAspect);
  const drawW = cellH * cellAspect;

  for (let i = 0; i < copies; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const x = gap + c * (cellW + gap) + (cellW - drawW) / 2;
    const y = gap + r * (cellH + gap);
    ctx.drawImage(img, x, y, drawW, cellH);
    ctx.strokeStyle = "#d4d4d4";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, drawW, cellH);
  }

  return canvasToBlob(canvas, "image/jpeg", 0.95);
}
