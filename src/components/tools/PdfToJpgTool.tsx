"use client";

import { useEffect, useRef, useState } from "react";
import { renderPdfPages } from "@/lib/pdf";
import { canvasToBlob, download, formatBytes, zip } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

interface Page {
  page: number;
  url: string;
  blob: Blob;
  width: number;
  height: number;
}

export function PdfToJpgTool() {
  const [file, setFile] = useState<File | null>(null);
  const [dpi, setDpi] = useState(150);
  const [format, setFormat] = useState<"jpeg" | "png">("jpeg");
  const [pages, setPages] = useState<Page[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const urls = useRef<string[]>([]);

  useEffect(() => {
    const list = urls.current;
    return () => list.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    setPages([]);
    try {
      // pdf.js renders at 72 pt per inch, so the scale is simply dpi / 72.
      const canvases = await renderPdfPages(file, dpi / 72, (page, total) =>
        setProgress(`Rendering page ${page} of ${total}…`),
      );
      const out: Page[] = [];
      for (let i = 0; i < canvases.length; i++) {
        const canvas = canvases[i];
        const blob = await canvasToBlob(
          canvas,
          format === "png" ? "image/png" : "image/jpeg",
          format === "png" ? undefined : 0.92,
        );
        const url = URL.createObjectURL(blob);
        urls.current.push(url);
        out.push({ page: i + 1, url, blob, width: canvas.width, height: canvas.height });
      }
      setPages(out);
      track("tool_used", { tool: "pdf-to-jpg", pages: out.length, dpi });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this PDF.");
    } finally {
      setBusy(false);
      setProgress("");
    }
  };

  const base = file ? file.name.replace(/\.pdf$/i, "") : "page";
  const ext = format === "png" ? "png" : "jpg";

  return (
    <div className="space-y-4">
      <Card>
        {file ? (
          <p className="text-sm text-neutral-600">
            {file.name} · {formatBytes(file.size)}
            <button className="ml-2 text-blue-700 underline" onClick={() => setFile(null)}>
              change
            </button>
          </p>
        ) : (
          <FileDrop
            accept="application/pdf"
            hint="Your PDF is read inside the browser and never uploaded"
            onFiles={(files) => {
              setFile(files[0]);
              setPages([]);
            }}
          />
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Field label="Quality">
            <select className={inputClass} value={dpi} onChange={(e) => setDpi(Number(e.target.value))}>
              <option value={96}>96 DPI — screen</option>
              <option value={150}>150 DPI — good</option>
              <option value={200}>200 DPI — upload ready</option>
              <option value={300}>300 DPI — print</option>
            </select>
          </Field>
          <Field label="Format">
            <select
              className={inputClass}
              value={format}
              onChange={(e) => setFormat(e.target.value as "jpeg" | "png")}
            >
              <option value="jpeg">JPG</option>
              <option value="png">PNG (larger, lossless)</option>
            </select>
          </Field>
          <div className="flex items-end">
            <PrimaryButton disabled={!file || busy} onClick={run}>
              {busy ? "Working…" : "Convert to images"}
            </PrimaryButton>
          </div>
        </div>
        {progress && <Note>{progress}</Note>}
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {pages.length > 0 && (
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-neutral-900">{pages.length} image(s) ready</p>
            {pages.length > 1 && (
              <PrimaryButton
                onClick={async () =>
                  download(
                    await zip(
                      pages.map((page) => ({
                        name: `${base}-page-${page.page}.${ext}`,
                        blob: page.blob,
                      })),
                    ),
                    `${base}-images.zip`,
                  )
                }
              >
                Download all as ZIP
              </PrimaryButton>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {pages.map((page) => (
              <div key={page.page} className="rounded-lg border border-neutral-200 p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={page.url} alt={`Page ${page.page}`} className="w-full rounded" />
                <p className="mt-2 text-xs text-neutral-500">
                  Page {page.page} · {page.width} × {page.height} · {formatBytes(page.blob.size)}
                </p>
                <button
                  type="button"
                  className="mt-1 text-sm text-blue-700 underline"
                  onClick={() => download(page.blob, `${base}-page-${page.page}.${ext}`)}
                >
                  download
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
