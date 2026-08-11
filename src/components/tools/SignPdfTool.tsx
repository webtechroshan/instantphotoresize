"use client";

import { useEffect, useRef, useState } from "react";
import { renderPdfPages, stampImage } from "@/lib/pdf";
import { blobToImage, canvasToBlob, download, formatBytes, newCanvas } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

interface Preview {
  url: string;
  width: number;
  height: number;
}

/** Turns a photographed signature into a transparent PNG so it sits on the page cleanly. */
async function toTransparent(file: File, threshold: number): Promise<Blob> {
  const img = await blobToImage(file);
  const { canvas, ctx } = newCanvas(img.naturalWidth, img.naturalHeight);
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < data.data.length; i += 4) {
    const luma =
      0.299 * data.data[i] + 0.587 * data.data[i + 1] + 0.114 * data.data[i + 2];
    if (luma > threshold) {
      data.data[i + 3] = 0;
    } else {
      // Darken the ink so a faint pen photograph still reads on paper.
      data.data[i] = Math.min(data.data[i], 40);
      data.data[i + 1] = Math.min(data.data[i + 1], 40);
      data.data[i + 2] = Math.min(data.data[i + 2], 70);
    }
  }
  ctx.putImageData(data, 0, 0);
  return canvasToBlob(canvas, "image/png");
}

export function SignPdfTool() {
  const [pdf, setPdf] = useState<File | null>(null);
  const [previews, setPreviews] = useState<Preview[]>([]);
  const [signature, setSignature] = useState<File | null>(null);
  const [signatureUrl, setSignatureUrl] = useState("");
  const [transparent, setTransparent] = useState(true);
  const [threshold, setThreshold] = useState(180);
  const [page, setPage] = useState(1);
  const [placement, setPlacement] = useState({ x: 0.6, y: 0.8 });
  const [width, setWidth] = useState(25);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const urls = useRef<string[]>([]);

  useEffect(() => {
    const list = urls.current;
    return () => list.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const loadPdf = async (file: File) => {
    setBusy(true);
    setError("");
    setPdf(file);
    try {
      const canvases = await renderPdfPages(file, 1, (p, total) =>
        setProgress(`Loading page ${p} of ${total}…`),
      );
      const list: Preview[] = [];
      for (const canvas of canvases) {
        const blob = await canvasToBlob(canvas, "image/jpeg", 0.8);
        const url = URL.createObjectURL(blob);
        urls.current.push(url);
        list.push({ url, width: canvas.width, height: canvas.height });
      }
      setPreviews(list);
      setPage(1);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this PDF.");
    } finally {
      setBusy(false);
      setProgress("");
    }
  };

  const loadSignature = (file: File) => {
    setSignature(file);
    const url = URL.createObjectURL(file);
    urls.current.push(url);
    setSignatureUrl(url);
  };

  const place = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setPlacement({
      x: Math.min(0.98, Math.max(0, (e.clientX - box.left) / box.width)),
      y: Math.min(0.98, Math.max(0, (e.clientY - box.top) / box.height)),
    });
  };

  const run = async () => {
    if (!pdf || !signature) return;
    setBusy(true);
    setError("");
    try {
      const image = transparent ? await toTransparent(signature, threshold) : signature;
      const blob = await stampImage(pdf, image, {
        page,
        xPct: placement.x,
        yPct: placement.y,
        widthPct: width / 100,
      });
      download(blob, pdf.name.replace(/\.pdf$/i, "") + "-signed.pdf");
      track("tool_used", { tool: "sign-pdf", page });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not sign this PDF.");
    } finally {
      setBusy(false);
    }
  };

  const preview = previews[page - 1];

  return (
    <div className="space-y-4">
      <Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-medium text-neutral-700">1. The document</p>
            {pdf ? (
              <p className="text-sm text-neutral-600">
                {pdf.name} · {formatBytes(pdf.size)} · {previews.length} page(s)
                <button className="ml-2 text-blue-700 underline" onClick={() => setPdf(null)}>
                  change
                </button>
              </p>
            ) : (
              <FileDrop
                accept="application/pdf"
                hint="The PDF you need to sign"
                onFiles={(files) => void loadPdf(files[0])}
              />
            )}
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-neutral-700">2. Your signature</p>
            {signature ? (
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={signatureUrl}
                  alt="Signature"
                  className="h-12 rounded border border-neutral-200 bg-white"
                />
                <button className="text-sm text-blue-700 underline" onClick={() => setSignature(null)}>
                  change
                </button>
              </div>
            ) : (
              <FileDrop
                accept="image/*"
                hint="A photo of your signature on white paper, or a PNG"
                onFiles={(files) => loadSignature(files[0])}
              />
            )}
          </div>
        </div>
        {progress && <Note>{progress}</Note>}
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {preview && (
        <Card>
          <p className="text-sm font-medium text-neutral-700">
            3. Click on the page where the signature should go
          </p>
          <div
            className="relative mt-3 cursor-crosshair overflow-hidden rounded-lg border border-neutral-200"
            onClick={place}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview.url} alt={`Page ${page}`} className="w-full" />
            {signatureUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={signatureUrl}
                alt=""
                className="pointer-events-none absolute"
                style={{
                  left: `${placement.x * 100}%`,
                  top: `${placement.y * 100}%`,
                  width: `${width}%`,
                }}
              />
            )}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-4">
            <Field label="Page">
              <select
                className={inputClass}
                value={page}
                onChange={(e) => setPage(Number(e.target.value))}
              >
                {previews.map((_, i) => (
                  <option key={i} value={i + 1}>
                    Page {i + 1}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={`Signature width · ${width}% of the page`}>
              <input
                type="range"
                min={8}
                max={60}
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                className="mt-2 w-full"
              />
            </Field>
            <Field label="Clean background">
              <label className="mt-2 flex items-center gap-2 text-sm text-neutral-700">
                <input
                  type="checkbox"
                  checked={transparent}
                  onChange={(e) => setTransparent(e.target.checked)}
                />
                Make the paper transparent
              </label>
            </Field>
            {transparent && (
              <Field label={`Sensitivity · ${threshold}`}>
                <input
                  type="range"
                  min={100}
                  max={240}
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="mt-2 w-full"
                />
              </Field>
            )}
          </div>

          <div className="mt-4">
            <PrimaryButton disabled={busy || !signature} onClick={run}>
              {busy ? "Signing…" : "Sign and download"}
            </PrimaryButton>
          </div>
          <Note>
            The rest of the document is untouched — only the page you chose gets the image, so text
            stays selectable.
          </Note>
        </Card>
      )}
    </div>
  );
}
