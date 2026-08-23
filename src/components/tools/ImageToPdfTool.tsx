"use client";

import { useState } from "react";
import { imagesToPdf } from "@/lib/pdf";
import { blobToImage, canvasToBlob, download, formatBytes, newCanvas, releaseImage } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

export function ImageToPdfTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [layout, setLayout] = useState<"a4" | "fit">("a4");
  const [maxKb, setMaxKb] = useState<number | "">("");
  const [result, setResult] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const move = (index: number, delta: number) => {
    setFiles((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  /** Re-encodes each page at `quality` so the whole PDF can be squeezed to a limit. */
  const renderPages = async (quality: number) => {
    const pages: Blob[] = [];
    for (const file of files) {
      const img = await blobToImage(file);
      const { canvas, ctx } = newCanvas(img.naturalWidth, img.naturalHeight);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      releaseImage(img);
      pages.push(await canvasToBlob(canvas, "image/jpeg", quality));
    }
    return pages;
  };

  const run = async () => {
    if (!files.length) return;
    setBusy(true);
    setError("");
    try {
      let pdf = await imagesToPdf(await renderPages(0.9), layout);
      if (typeof maxKb === "number" && maxKb > 0) {
        for (const quality of [0.7, 0.5, 0.35, 0.22]) {
          if (pdf.size / 1024 <= maxKb) break;
          pdf = await imagesToPdf(await renderPages(quality), layout);
        }
      }
      setResult(pdf);
      track("tool_used", { tool: "image_to_pdf", pages: files.length });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not build the PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <FileDrop
          accept="image/*"
          multiple
          hint="JPG or PNG · the order below becomes the page order"
          onFiles={(picked) => setFiles((prev) => [...prev, ...picked])}
        />
        {files.length > 0 && (
          <ul className="mt-4 divide-y divide-neutral-100 text-sm">
            {files.map((file, i) => (
              <li key={`${file.name}-${i}`} className="flex items-center justify-between py-2">
                <span className="truncate text-neutral-700">
                  {i + 1}. {file.name}
                </span>
                <span className="flex items-center gap-2 text-neutral-500">
                  <Note>{formatBytes(file.size)}</Note>
                  <button onClick={() => move(i, -1)} aria-label="Move up" className="px-1.5">
                    ↑
                  </button>
                  <button onClick={() => move(i, 1)} aria-label="Move down" className="px-1.5">
                    ↓
                  </button>
                  <button
                    onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                    aria-label="Remove"
                    className="px-1.5 text-red-600"
                  >
                    ✕
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Page layout">
            <select
              className={inputClass}
              value={layout}
              onChange={(e) => setLayout(e.target.value as "a4" | "fit")}
            >
              <option value="a4">A4 pages with margins</option>
              <option value="fit">Page sized to the image</option>
            </select>
          </Field>
          <Field label="Maximum size (KB, optional)">
            <input
              type="number"
              className={inputClass}
              placeholder="no limit"
              value={maxKb}
              onChange={(e) => setMaxKb(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </Field>
        </div>
        <div className="mt-4">
          <PrimaryButton disabled={!files.length || busy} onClick={run}>
            {busy ? "Building…" : "Create PDF"}
          </PrimaryButton>
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">
            PDF ready · {formatBytes(result.size)}
          </p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result, "document.pdf")}>
              Download PDF
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
