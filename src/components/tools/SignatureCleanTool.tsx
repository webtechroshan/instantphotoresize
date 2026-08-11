"use client";

import { useEffect, useRef, useState } from "react";
import {
  EXT,
  blobToImage,
  canvasToBlob,
  download,
  encodeToTarget,
  formatBytes,
  newCanvas,
} from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

type Output = "png" | "jpeg";

/** Drops the paper, darkens the ink and trims the empty border around it. */
function clean(
  img: HTMLImageElement,
  threshold: number,
  ink: string,
  transparent: boolean,
  trim: boolean,
  thicken: boolean,
) {
  const { canvas, ctx } = newCanvas(img.naturalWidth, img.naturalHeight);
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const rgb = {
    r: parseInt(ink.slice(1, 3), 16),
    g: parseInt(ink.slice(3, 5), 16),
    b: parseInt(ink.slice(5, 7), 16),
  };

  let minX = canvas.width;
  let minY = canvas.height;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const i = (y * canvas.width + x) * 4;
      const luma = 0.299 * data.data[i] + 0.587 * data.data[i + 1] + 0.114 * data.data[i + 2];
      if (luma > threshold) {
        if (transparent) {
          data.data[i + 3] = 0;
        } else {
          data.data[i] = 255;
          data.data[i + 1] = 255;
          data.data[i + 2] = 255;
        }
      } else {
        data.data[i] = rgb.r;
        data.data[i + 1] = rgb.g;
        data.data[i + 2] = rgb.b;
        data.data[i + 3] = 255;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  ctx.putImageData(data, 0, 0);

  if (thicken) {
    // A second draw at a one-pixel offset makes thin pen strokes survive compression.
    ctx.globalAlpha = 0.6;
    ctx.drawImage(canvas, 1, 1);
    ctx.drawImage(canvas, -1, 0);
    ctx.globalAlpha = 1;
  }

  if (!trim || maxX <= minX || maxY <= minY) return canvas;

  const pad = Math.round(Math.max(canvas.width, canvas.height) * 0.02);
  const x = Math.max(0, minX - pad);
  const y = Math.max(0, minY - pad);
  const width = Math.min(canvas.width - x, maxX - minX + pad * 2);
  const height = Math.min(canvas.height - y, maxY - minY + pad * 2);
  const cropped = newCanvas(width, height);
  cropped.ctx.drawImage(canvas, x, y, width, height, 0, 0, width, height);
  return cropped.canvas;
}

export function SignatureCleanTool() {
  const [file, setFile] = useState<File | null>(null);
  const [threshold, setThreshold] = useState(180);
  const [ink, setInk] = useState("#101828");
  const [format, setFormat] = useState<Output>("png");
  const [trim, setTrim] = useState(true);
  const [thicken, setThicken] = useState(false);
  const [maxKb, setMaxKb] = useState<number | "">("");
  const [result, setResult] = useState<{ url: string; blob: Blob; w: number; h: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const urlRef = useRef<string | null>(null);

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const img = await blobToImage(file);
      const canvas = clean(img, threshold, ink, format === "png", trim, thicken);
      const blob =
        format === "png"
          ? await canvasToBlob(canvas, "image/png")
          : await encodeToTarget(
              canvas,
              "jpeg",
              typeof maxKb === "number" && maxKb > 0 ? maxKb : undefined,
            );
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob, w: canvas.width, h: canvas.height });
      track("tool_used", { tool: "signature-transparent", format });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not clean this signature.");
    } finally {
      setBusy(false);
    }
  };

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
            accept="image/*"
            hint="Photograph your signature on plain white paper in good light"
            onFiles={(files) => {
              setFile(files[0]);
              setResult(null);
            }}
          />
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <Field label={`Paper sensitivity · ${threshold}`}>
            <input
              type="range"
              min={100}
              max={240}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </Field>
          <Field label="Ink colour">
            <select className={inputClass} value={ink} onChange={(e) => setInk(e.target.value)}>
              <option value="#101828">Black</option>
              <option value="#12327a">Blue</option>
              <option value="#1f2937">Dark grey</option>
            </select>
          </Field>
          <Field label="Output">
            <select
              className={inputClass}
              value={format}
              onChange={(e) => setFormat(e.target.value as Output)}
            >
              <option value="png">Transparent PNG</option>
              <option value="jpeg">JPG on white</option>
            </select>
          </Field>
          <Field label="Max KB (JPG only)">
            <input
              type="number"
              min={2}
              className={inputClass}
              value={maxKb}
              disabled={format === "png"}
              onChange={(e) => setMaxKb(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </Field>
        </div>

        <div className="mt-3 flex flex-wrap gap-4 text-sm text-neutral-700">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={trim} onChange={(e) => setTrim(e.target.checked)} />
            Trim the empty space around the signature
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={thicken} onChange={(e) => setThicken(e.target.checked)} />
            Thicken faint strokes
          </label>
        </div>

        <div className="mt-4">
          <PrimaryButton disabled={!file || busy} onClick={run}>
            {busy ? "Working…" : "Clean signature"}
          </PrimaryButton>
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
        <Note>
          If parts of the pen stroke disappear, lower the sensitivity. If grey paper texture
          remains, raise it.
        </Note>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Result</p>
          <div
            className="mt-3 inline-block rounded-lg border border-neutral-200 p-3"
            style={{
              backgroundImage:
                format === "png"
                  ? "linear-gradient(45deg,#eee 25%,transparent 25%),linear-gradient(-45deg,#eee 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#eee 75%),linear-gradient(-45deg,transparent 75%,#eee 75%)"
                  : undefined,
              backgroundSize: "16px 16px",
              backgroundPosition: "0 0,0 8px,8px -8px,-8px 0",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={result.url} alt="Cleaned signature" className="max-h-40" />
          </div>
          <p className="mt-2 text-sm text-neutral-600">
            {result.w} × {result.h} px · {formatBytes(result.blob.size)}
          </p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result.blob, `signature.${EXT[format]}`)}>
              Download
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
