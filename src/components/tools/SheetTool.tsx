"use client";

import { useEffect, useRef, useState } from "react";
import { blobToImage, canvasToBlob, download, formatBytes, newCanvas, setJpegDpi } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

const PAPERS = {
  "4x6": { w: 4, h: 6, label: '4" × 6" photo paper' },
  a4: { w: 8.27, h: 11.69, label: "A4 sheet" },
};

const SIZES = {
  passport: { w: 35, h: 45, label: "Passport 35 × 45 mm" },
  stamp: { w: 22, h: 27, label: "Stamp 22 × 27 mm" },
  postcard: { w: 102, h: 152, label: "Postcard 102 × 152 mm" },
  "2x2": { w: 51, h: 51, label: 'US visa 2" × 2"' },
};

const DPI = 300;
const MM = DPI / 25.4;

export function SheetTool() {
  const [file, setFile] = useState<File | null>(null);
  const [paper, setPaper] = useState<keyof typeof PAPERS>("4x6");
  const [size, setSize] = useState<keyof typeof SIZES>("passport");
  const [copies, setCopies] = useState(8);
  const [guides, setGuides] = useState(true);
  const [result, setResult] = useState<{ url: string; blob: Blob } | null>(null);
  const [error, setError] = useState("");
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const build = async () => {
    if (!file) return;
    setError("");
    try {
      const img = await blobToImage(file);
      const sheetW = Math.round(PAPERS[paper].w * DPI);
      const sheetH = Math.round(PAPERS[paper].h * DPI);
      const cellW = Math.round(SIZES[size].w * MM);
      const cellH = Math.round(SIZES[size].h * MM);
      const gap = Math.round(2 * MM);
      const margin = Math.round(4 * MM);

      const cols = Math.max(1, Math.floor((sheetW - margin * 2 + gap) / (cellW + gap)));
      const rows = Math.max(1, Math.floor((sheetH - margin * 2 + gap) / (cellH + gap)));
      const capacity = cols * rows;

      const { canvas, ctx } = newCanvas(sheetW, sheetH);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, sheetW, sheetH);

      const count = Math.min(copies, capacity);
      // Cover-fit the source into each cell so faces are never squashed.
      const scale = Math.max(cellW / img.naturalWidth, cellH / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;

      for (let i = 0; i < count; i++) {
        const x = margin + (i % cols) * (cellW + gap);
        const y = margin + Math.floor(i / cols) * (cellH + gap);
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, cellW, cellH);
        ctx.clip();
        ctx.drawImage(img, x - (drawW - cellW) / 2, y - (drawH - cellH) / 2, drawW, drawH);
        ctx.restore();
        if (guides) {
          ctx.strokeStyle = "#c8c8c8";
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, cellW, cellH);
        }
      }

      const jpeg = await canvasToBlob(canvas, "image/jpeg", 0.94);
      const blob = await setJpegDpi(jpeg, DPI);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob });
      if (copies > capacity) {
        setError(`This paper fits ${capacity} copies at that size — the sheet shows ${capacity}.`);
      }
      track("tool_used", { tool: "sheet", paper, size, copies: count });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not build the sheet.");
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        {file ? (
          <p className="text-sm text-neutral-600">
            {file.name} · {formatBytes(file.size)}{" "}
            <button className="ml-2 text-blue-700 underline" onClick={() => setFile(null)}>
              change
            </button>
          </p>
        ) : (
          <FileDrop
            accept="image/*"
            hint="Use an already-cropped passport photo for the best print"
            onFiles={(files) => setFile(files[0])}
          />
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <Field label="Paper">
            <select
              className={inputClass}
              value={paper}
              onChange={(e) => setPaper(e.target.value as keyof typeof PAPERS)}
            >
              {Object.entries(PAPERS).map(([id, p]) => (
                <option key={id} value={id}>
                  {p.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Photo size">
            <select
              className={inputClass}
              value={size}
              onChange={(e) => setSize(e.target.value as keyof typeof SIZES)}
            >
              {Object.entries(SIZES).map(([id, s]) => (
                <option key={id} value={id}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Copies">
            <input
              type="number"
              min={1}
              max={60}
              className={inputClass}
              value={copies}
              onChange={(e) => setCopies(Number(e.target.value))}
            />
          </Field>
          <label className="flex items-end gap-2 pb-2 text-sm text-neutral-700">
            <input type="checkbox" checked={guides} onChange={(e) => setGuides(e.target.checked)} />
            Cutting guides
          </label>
        </div>

        <div className="mt-4">
          <PrimaryButton disabled={!file} onClick={build}>
            Build sheet
          </PrimaryButton>
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Printable sheet (300 DPI)</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Printable photo sheet"
            className="mt-3 max-h-96 rounded-lg border border-neutral-200"
          />
          <div className="mt-3 flex items-center gap-3">
            <PrimaryButton onClick={() => download(result.blob, `photo-sheet-${paper}.jpg`)}>
              Download sheet
            </PrimaryButton>
            <Note>{formatBytes(result.blob.size)}</Note>
          </div>
        </Card>
      )}
    </div>
  );
}
