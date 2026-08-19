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

type Output = "jpeg" | "png";

interface Preset {
  id: string;
  label: string;
  width: number;
  height: number;
  minKb?: number;
  maxKb?: number;
  note: string;
}

const PRESETS: Preset[] = [
  {
    id: "bank-240",
    label: "Banking exams (IBPS, SBI, RBI) — 240 × 240 px",
    width: 240,
    height: 240,
    minKb: 20,
    maxKb: 50,
    note: "Left thumb impression, 240 × 240 px, 20–50 KB, JPEG on a white background.",
  },
  {
    id: "rrb-140x60",
    label: "Railway and state forms — 140 × 60 px",
    width: 140,
    height: 60,
    minKb: 10,
    maxKb: 20,
    note: "Some railway and state portals reuse the signature box for the thumb impression.",
  },
  {
    id: "police-35x15mm",
    label: "35 × 15 mm at 200 DPI — 276 × 118 px",
    width: 276,
    height: 118,
    minKb: 5,
    maxKb: 20,
    note: "The physical box printed on police and state application forms.",
  },
  {
    id: "square-300",
    label: "Square 300 × 300 px",
    width: 300,
    height: 300,
    maxKb: 50,
    note: "A safe general size when the notification states no pixel dimensions.",
  },
  { id: "custom", label: "Custom size", width: 240, height: 240, note: "Enter your own box." },
];

/** Whitens the paper, forces the ink to a single colour and trims the empty border. */
function cleanImpression(img: HTMLImageElement, threshold: number, ink: string, trim: boolean) {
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
        data.data[i] = 255;
        data.data[i + 1] = 255;
        data.data[i + 2] = 255;
      } else {
        // Keep the ridge detail by blending the ink colour with the original darkness.
        const mix = Math.min(1, (threshold - luma) / threshold + 0.35);
        data.data[i] = Math.round(255 - (255 - rgb.r) * mix);
        data.data[i + 1] = Math.round(255 - (255 - rgb.g) * mix);
        data.data[i + 2] = Math.round(255 - (255 - rgb.b) * mix);
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
      data.data[i + 3] = 255;
    }
  }
  ctx.putImageData(data, 0, 0);

  if (!trim || maxX <= minX || maxY <= minY) return canvas;
  const pad = Math.round(Math.max(canvas.width, canvas.height) * 0.03);
  const x = Math.max(0, minX - pad);
  const y = Math.max(0, minY - pad);
  const width = Math.min(canvas.width - x, maxX - minX + pad * 2);
  const height = Math.min(canvas.height - y, maxY - minY + pad * 2);
  const cropped = newCanvas(width, height);
  cropped.ctx.fillStyle = "#ffffff";
  cropped.ctx.fillRect(0, 0, width, height);
  cropped.ctx.drawImage(canvas, x, y, width, height, 0, 0, width, height);
  return cropped.canvas;
}

/** Fits the impression inside the exact target box on white, without distorting it. */
function fitToBox(source: HTMLCanvasElement, width: number, height: number) {
  const { canvas, ctx } = newCanvas(width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  const scale = Math.min(width / source.width, height / source.height);
  const w = source.width * scale;
  const h = source.height * scale;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, (width - w) / 2, (height - h) / 2, w, h);
  return canvas;
}

export function ThumbImpressionTool() {
  const [file, setFile] = useState<File | null>(null);
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [customW, setCustomW] = useState(240);
  const [customH, setCustomH] = useState(240);
  const [threshold, setThreshold] = useState(190);
  const [ink, setInk] = useState("#12327a");
  const [format, setFormat] = useState<Output>("jpeg");
  const [trim, setTrim] = useState(true);
  const [result, setResult] = useState<{ url: string; blob: Blob; w: number; h: number } | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const urlRef = useRef<string | null>(null);

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const target =
    preset.id === "custom"
      ? { width: customW, height: customH }
      : { width: preset.width, height: preset.height };

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const img = await blobToImage(file);
      const cleaned = cleanImpression(img, threshold, ink, trim);
      const canvas = fitToBox(cleaned, Math.max(1, target.width), Math.max(1, target.height));
      const blob =
        format === "png"
          ? await canvasToBlob(canvas, "image/png")
          : await encodeToTarget(canvas, "jpeg", preset.maxKb, preset.minKb);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob, w: canvas.width, h: canvas.height });
      track("tool_used", { tool: "thumb-impression", preset: preset.id });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not clean this thumb impression.");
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
            hint="Press your thumb on a stamp pad, print it on plain white paper and photograph it flat"
            onFiles={(files) => {
              setFile(files[0]);
              setResult(null);
            }}
          />
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Form / exam size">
            <select
              className={inputClass}
              value={presetId}
              onChange={(e) => setPresetId(e.target.value)}
            >
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </Field>
          {preset.id === "custom" ? (
            <div className="grid grid-cols-2 gap-3">
              <Field label="Width (px)">
                <input
                  type="number"
                  min={20}
                  className={inputClass}
                  value={customW}
                  onChange={(e) => setCustomW(Number(e.target.value))}
                />
              </Field>
              <Field label="Height (px)">
                <input
                  type="number"
                  min={20}
                  className={inputClass}
                  value={customH}
                  onChange={(e) => setCustomH(Number(e.target.value))}
                />
              </Field>
            </div>
          ) : (
            <Field label="Output">
              <p className="pt-2 text-sm text-neutral-600">
                {target.width} × {target.height} px
                {preset.minKb || preset.maxKb
                  ? ` · ${preset.minKb ?? 0}–${preset.maxKb ?? "?"} KB`
                  : ""}
              </p>
            </Field>
          )}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Field label={`Paper sensitivity · ${threshold}`}>
            <input
              type="range"
              min={120}
              max={245}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </Field>
          <Field label="Ink colour">
            <select className={inputClass} value={ink} onChange={(e) => setInk(e.target.value)}>
              <option value="#12327a">Blue stamp pad</option>
              <option value="#101828">Black</option>
              <option value="#7f1d1d">Red</option>
            </select>
          </Field>
          <Field label="Format">
            <select
              className={inputClass}
              value={format}
              onChange={(e) => setFormat(e.target.value as Output)}
            >
              <option value="jpeg">JPG on white — what forms want</option>
              <option value="png">PNG</option>
            </select>
          </Field>
        </div>

        <label className="mt-3 flex items-center gap-2 text-sm text-neutral-700">
          <input type="checkbox" checked={trim} onChange={(e) => setTrim(e.target.checked)} />
          Trim the empty paper around the impression
        </label>

        <div className="mt-4">
          <PrimaryButton disabled={!file || busy} onClick={run}>
            {busy ? "Working…" : "Clean thumb impression"}
          </PrimaryButton>
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
        <Note>
          If the ridges start to disappear, lower the sensitivity. If grey paper remains around the
          impression, raise it. Use your left thumb unless the notification says otherwise.
        </Note>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Result</p>
          <div className="mt-3 inline-block rounded-lg border border-neutral-200 p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={result.url} alt="Cleaned thumb impression" className="max-h-48" />
          </div>
          <p className="mt-2 text-sm text-neutral-600">
            {result.w} × {result.h} px · {formatBytes(result.blob.size)}
          </p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result.blob, `thumb.${EXT[format]}`)}>
              Download
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
