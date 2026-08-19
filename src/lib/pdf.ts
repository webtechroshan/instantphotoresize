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

/** Stamps an image onto one page, positioned as a fraction of the page box. */
export async function stampImage(
  file: File | Blob,
  image: Blob,
  placement: { page: number; xPct: number; yPct: number; widthPct: number },
): Promise<Blob> {
  const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  const bytes = new Uint8Array(await image.arrayBuffer());
  const embedded =
    image.type === "image/png" ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
  const page = doc.getPage(Math.min(Math.max(0, placement.page - 1), doc.getPageCount() - 1));
  const { width, height } = page.getSize();
  const drawW = width * placement.widthPct;
  const drawH = (drawW / embedded.width) * embedded.height;
  page.drawImage(embedded, {
    x: width * placement.xPct,
    // PDF coordinates start at the bottom-left, the UI works from the top.
    y: height * (1 - placement.yPct) - drawH,
    width: drawW,
    height: drawH,
  });
  return pdfBlob(await doc.save());
}

/** Reorders, drops and rotates pages in one pass. */
export async function organisePages(
  file: File,
  pages: { index: number; rotation: number }[],
): Promise<Blob> {
  const doc = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const copied = await out.copyPages(
    doc,
    pages.map((p) => p.index),
  );
  copied.forEach((page, i) => {
    const rotation = pages[i].rotation % 360;
    if (rotation) page.setRotation(degrees((page.getRotation().angle + rotation) % 360));
    out.addPage(page);
  });
  return pdfBlob(await out.save());
}

export const PAGE_BOXES: Record<string, { width: number; height: number }> = {
  a4: { width: 595.28, height: 841.89 },
  a5: { width: 419.53, height: 595.28 },
  a3: { width: 841.89, height: 1190.55 },
  letter: { width: 612, height: 792 },
  legal: { width: 612, height: 1008 },
};

/** Re-lays every page onto a standard paper size, scaled to fit inside the margins. */
export async function resizePdfPages(
  file: File,
  box: { width: number; height: number },
  margin: number,
  landscape: boolean,
): Promise<Blob> {
  const source = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const pageW = landscape ? box.height : box.width;
  const pageH = landscape ? box.width : box.height;
  const embedded = await out.embedPdf(source, source.getPageIndices());

  embedded.forEach((page) => {
    const target = out.addPage([pageW, pageH]);
    const scale = Math.min(
      (pageW - margin * 2) / page.width,
      (pageH - margin * 2) / page.height,
    );
    const width = page.width * scale;
    const height = page.height * scale;
    target.drawPage(page, {
      x: (pageW - width) / 2,
      y: (pageH - height) / 2,
      width,
      height,
    });
  });
  return pdfBlob(await out.save());
}

/**
 * Re-saves a PDF without its password. A file that is not encrypted is copied
 * losslessly; an encrypted one is opened through pdf.js with the password and
 * rasterised, because pdf-lib cannot decrypt, keeping the original page size.
 */
export async function unlockPdf(
  file: File,
  password: string,
  onProgress?: (message: string) => void,
): Promise<Blob> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  try {
    const plain = await PDFDocument.load(bytes);
    return pdfBlob(await plain.save());
  } catch {
    // Encrypted: fall through to the pdf.js path below.
  }

  const lib = await getPdfJs();
  const doc = await lib.getDocument({ data: bytes, password }).promise;
  const out = await PDFDocument.create();
  for (let i = 1; i <= doc.numPages; i++) {
    onProgress?.(`Reading page ${i} of ${doc.numPages}…`);
    const page = await doc.getPage(i);
    const points = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: 2 });
    const { canvas, ctx } = newCanvas(viewport.width, viewport.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport }).promise;
    const jpeg = await canvasToBlob(canvas, "image/jpeg", 0.9);
    const embedded = await out.embedJpg(new Uint8Array(await jpeg.arrayBuffer()));
    const target = out.addPage([points.width, points.height]);
    target.drawImage(embedded, { x: 0, y: 0, width: points.width, height: points.height });
  }
  return pdfBlob(await out.save());
}

/** Pulls the embedded text layer out of a PDF, page by page. */
export async function extractText(
  file: File,
  onProgress?: (message: string) => void,
): Promise<{ page: number; text: string }[]> {
  const lib = await getPdfJs();
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const out: { page: number; text: string }[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    onProgress?.(`Reading page ${i} of ${doc.numPages}…`);
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const text = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    out.push({ page: i, text });
  }
  return out;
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
