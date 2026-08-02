import { PDFDocument, degrees } from "pdf-lib";
import { canvasToBlob, newCanvas } from "./tools";

/** A4 at 72 pt/inch, used when images are placed on a fixed page. */
export const A4 = { width: 595.28, height: 841.89 };

/** pdf-lib returns a Uint8Array whose buffer type is too wide for the Blob constructor. */
function pdfBlob(bytes: Uint8Array): Blob {
  return new Blob([bytes.slice().buffer as ArrayBuffer], { type: "application/pdf" });
}

type PdfJs = typeof import("pdfjs-dist");
let pdfjs: PdfJs | null = null;

/** pdf.js is loaded lazily so the worker only ships to visitors who open a PDF tool. */
async function getPdfJs(): Promise<PdfJs> {
  if (!pdfjs) {
    const lib = await import("pdfjs-dist");
    lib.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/build/pdf.worker.min.mjs",
      import.meta.url,
    ).toString();
    pdfjs = lib;
  }
  return pdfjs;
}

export async function pdfPageCount(file: File | Blob) {
  const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  return doc.getPageCount();
}

/** Rasterises every page so we can re-encode it as a JPEG at a controlled quality. */
export async function renderPdfPages(
  file: File | Blob,
  scale: number,
  onProgress?: (page: number, total: number) => void,
): Promise<HTMLCanvasElement[]> {
  const lib = await getPdfJs();
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages: HTMLCanvasElement[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const viewport = page.getViewport({ scale });
    const { canvas, ctx } = newCanvas(viewport.width, viewport.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    pages.push(canvas);
    onProgress?.(i, doc.numPages);
  }
  return pages;
}

/** Builds a PDF whose pages are exactly the supplied JPEG images. */
export async function imagesToPdf(
  images: Blob[],
  layout: "fit" | "a4",
  margin = 24,
): Promise<Blob> {
  const doc = await PDFDocument.create();
  for (const image of images) {
    const bytes = new Uint8Array(await image.arrayBuffer());
    const embedded =
      image.type === "image/png" ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);

    if (layout === "fit") {
      const page = doc.addPage([embedded.width, embedded.height]);
      page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
    } else {
      const page = doc.addPage([A4.width, A4.height]);
      const maxW = A4.width - margin * 2;
      const maxH = A4.height - margin * 2;
      const scale = Math.min(maxW / embedded.width, maxH / embedded.height);
      const w = embedded.width * scale;
      const h = embedded.height * scale;
      page.drawImage(embedded, {
        x: (A4.width - w) / 2,
        y: (A4.height - h) / 2,
        width: w,
        height: h,
      });
    }
  }
  return pdfBlob(await doc.save());
}

/**
 * Compresses a PDF by rasterising it and re-encoding pages as JPEG, lowering both
 * render scale and JPEG quality until the document fits `targetKb`.
 */
export async function compressPdf(
  file: File,
  targetKb: number,
  onProgress?: (message: string) => void,
): Promise<{ blob: Blob; scale: number; quality: number }> {
  const attempts: { scale: number; quality: number }[] = [
    { scale: 1.5, quality: 0.8 },
    { scale: 1.2, quality: 0.65 },
    { scale: 1.0, quality: 0.5 },
    { scale: 0.8, quality: 0.4 },
    { scale: 0.6, quality: 0.3 },
  ];

  let last: Blob | null = null;
  let used = attempts[attempts.length - 1];
  for (const attempt of attempts) {
    onProgress?.(`Trying ${Math.round(attempt.quality * 100)}% quality…`);
    const canvases = await renderPdfPages(file, attempt.scale);
    const jpegs = await Promise.all(
      canvases.map((canvas) => canvasToBlob(canvas, "image/jpeg", attempt.quality)),
    );
    const blob = await imagesToPdf(jpegs, "fit");
    last = blob;
    used = attempt;
    if (blob.size / 1024 <= targetKb) break;
  }
  return { blob: last as Blob, scale: used.scale, quality: used.quality };
}

export async function mergePdfs(files: File[]): Promise<Blob> {
  const out = await PDFDocument.create();
  for (const file of files) {
    const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
    const pages = await out.copyPages(doc, doc.getPageIndices());
    pages.forEach((page) => out.addPage(page));
  }
  return pdfBlob(await out.save());
}

/** `pages` is a 1-based list of page numbers to keep, in the given order. */
export async function extractPages(file: File, pages: number[]): Promise<Blob> {
  const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const indices = pages
    .map((p) => p - 1)
    .filter((i) => i >= 0 && i < doc.getPageCount());
  const copied = await out.copyPages(doc, indices);
  copied.forEach((page) => out.addPage(page));
  return pdfBlob(await out.save());
}

export async function rotatePdf(file: File, angle: number): Promise<Blob> {
  const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  doc
    .getPages()
    .forEach((page) => page.setRotation(degrees((page.getRotation().angle + angle) % 360)));
  return pdfBlob(await doc.save());
}

/** Parses "1-3, 7, 10" into [1,2,3,7,10]. */
export function parsePageRange(input: string, max: number): number[] {
  const pages: number[] = [];
  for (const part of input.split(",")) {
    const range = part.trim().match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      const [from, to] = [Number(range[1]), Number(range[2])];
      for (let p = Math.min(from, to); p <= Math.max(from, to); p++) pages.push(p);
    } else if (/^\d+$/.test(part.trim())) {
      pages.push(Number(part.trim()));
    }
  }
  return pages.filter((p) => p >= 1 && p <= max);
}
