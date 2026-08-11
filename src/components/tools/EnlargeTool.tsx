"use client";

import { useEffect, useRef, useState } from "react";
import {
  EXT,
  blobToImage,
  canvasToBlob,
  download,
  formatBytes,
  newCanvas,
  padToMinKb,
  type OutputFormat,
} from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

/** Repeated small upscales look better than one big jump, and sharpening hides the softness. */
function upscale(img: HTMLImageElement, targetW: number, targetH: number) {
  let current = newCanvas(img.naturalWidth, img.naturalHeight);
  current.ctx.drawImage(img, 0, 0);

  while (current.canvas.width * 2 <= targetW && current.canvas.height * 2 <= targetH) {
    const next = newCanvas(current.canvas.width * 2, current.canvas.height * 2);
    next.ctx.drawImage(current.canvas, 0, 0, next.canvas.width, next.canvas.height);
    current = next;
  }

  const final = newCanvas(targetW, targetH);
  final.ctx.drawImage(current.canvas, 0, 0, targetW, targetH);
  return final.canvas;
}

function sharpen(canvas: HTMLCanvasElement, amount: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx || amount <= 0) return;
  const src = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const out = ctx.createImageData(canvas.width, canvas.height);
  const { width, height } = canvas;
  const k = amount;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      for (let c = 0; c < 3; c++) {
        const centre = src.data[i + c];
        const left = src.data[i + c - (x > 0 ? 4 : 0)];
        const right = src.data[i + c + (x < width - 1 ? 4 : 0)];
        const up = src.data[i + c - (y > 0 ? width * 4 : 0)];
        const down = src.data[i + c + (y < height - 1 ? width * 4 : 0)];
        const value = centre * (1 + 4 * k) - k * (left + right + up + down);
        out.data[i + c] = Math.max(0, Math.min(255, value));
      }
      out.data[i + 3] = src.data[i + 3];
    }
  }
  ctx.putImageData(out, 0, 0);
}

export function EnlargeTool() {
  const [file, setFile] = useState<File | null>(null);
  const [source, setSource] = useState<{ width: number; height: number } | null>(null);
  const [factor, setFactor] = useState(2);
  const [sharpness, setSharpness] = useState(0.3);
  const [format, setFormat] = useState<OutputFormat>("jpeg");
  const [minKb, setMinKb] = useState<number | "">("");
  const [result, setResult] = useState<{ url: string; blob: Blob; w: number; h: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const urlRef = useRef<string | null>(null);

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  const pick = async (picked: File) => {
    setError("");
    setResult(null);
    setFile(picked);
    try {
      const img = await blobToImage(picked);
      setSource({ width: img.naturalWidth, height: img.naturalHeight });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this image.");
    }
  };

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const img = await blobToImage(file);
      const targetW = Math.round(img.naturalWidth * factor);
      const targetH = Math.round(img.naturalHeight * factor);
      if (targetW > 10000 || targetH > 10000) {
        setError("That would be larger than 10000 pixels a side — choose a smaller factor.");
        return;
      }
      const canvas = upscale(img, targetW, targetH);
      sharpen(canvas, sharpness);

      let blob = await canvasToBlob(
        canvas,
        format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg",
        format === "png" ? undefined : 0.95,
      );
      if (typeof minKb === "number" && minKb > 0) {
        blob = await padToMinKb(blob, minKb, blob.type);
      }

      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob, w: targetW, h: targetH });
      track("tool_used", { tool: "increase-image-size", factor });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not enlarge this image.");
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
            {source ? ` · ${source.width} × ${source.height} px` : ""}
            <button className="ml-2 text-blue-700 underline" onClick={() => setFile(null)}>
              change
            </button>
          </p>
        ) : (
          <FileDrop
            accept="image/*"
            hint="A small or low-resolution photo — processed on your device"
            onFiles={(files) => void pick(files[0])}
          />
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <Field label="Enlarge by">
            <select
              className={inputClass}
              value={factor}
              onChange={(e) => setFactor(Number(e.target.value))}
            >
              <option value={1.5}>1.5×</option>
              <option value={2}>2×</option>
              <option value={3}>3×</option>
              <option value={4}>4×</option>
            </select>
          </Field>
          <Field label={`Sharpen · ${Math.round(sharpness * 100)}%`}>
            <input
              type="range"
              min={0}
              max={80}
              value={sharpness * 100}
              onChange={(e) => setSharpness(Number(e.target.value) / 100)}
              className="mt-2 w-full"
            />
          </Field>
          <Field label="Format">
            <select
              className={inputClass}
              value={format}
              onChange={(e) => setFormat(e.target.value as OutputFormat)}
            >
              <option value="jpeg">JPG</option>
              <option value="png">PNG</option>
              <option value="webp">WEBP</option>
            </select>
          </Field>
          <Field label="Minimum KB (optional)">
            <input
              type="number"
              min={1}
              placeholder="pad up to this"
              className={inputClass}
              value={minKb}
              onChange={(e) => setMinKb(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </Field>
        </div>

        {source && (
          <p className="mt-3 text-xs text-neutral-500">
            Output: {Math.round(source.width * factor)} × {Math.round(source.height * factor)} px
          </p>
        )}

        <div className="mt-4">
          <PrimaryButton disabled={!file || busy} onClick={run}>
            {busy ? "Working…" : "Increase size"}
          </PrimaryButton>
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
        <Note>
          Enlarging cannot invent detail that was never captured. If a form insists on a minimum
          pixel size, a fresh photo always beats an upscale.
        </Note>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Result</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Enlarged image"
            className="mt-3 max-h-72 rounded-lg border border-neutral-200"
          />
          <p className="mt-2 text-sm text-neutral-600">
            {result.w} × {result.h} px · {formatBytes(result.blob.size)}
          </p>
          <div className="mt-3">
            <PrimaryButton
              onClick={() => download(result.blob, `enlarged-${result.w}x${result.h}.${EXT[format]}`)}
            >
              Download
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
