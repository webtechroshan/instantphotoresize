"use client";

import { useEffect, useRef, useState } from "react";
import {
  EXT,
  MM_PER_INCH,
  blobToImage,
  download,
  encodeToTarget,
  formatBytes,
  newCanvas,
  setJpegDpi,
  type OutputFormat,
} from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

type Unit = "px" | "cm" | "mm" | "inch";

const COMMON: { label: string; w: number; h: number; unit: Unit }[] = [
  { label: "3.5 × 4.5 cm passport", w: 3.5, h: 4.5, unit: "cm" },
  { label: "2 × 2 inch US visa", w: 2, h: 2, unit: "inch" },
  { label: "200 × 230 px bank forms", w: 200, h: 230, unit: "px" },
  { label: "630 × 810 px Passport Seva", w: 630, h: 810, unit: "px" },
  { label: "600 × 600 px square", w: 600, h: 600, unit: "px" },
  { label: "1920 × 1080 px full HD", w: 1920, h: 1080, unit: "px" },
];

function toPx(value: number, unit: Unit, dpi: number) {
  if (unit === "px") return Math.round(value);
  if (unit === "inch") return Math.round(value * dpi);
  if (unit === "cm") return Math.round((value * 10 * dpi) / MM_PER_INCH);
  return Math.round((value * dpi) / MM_PER_INCH);
}

function fromPx(px: number, unit: Unit, dpi: number) {
  if (unit === "px") return px;
  if (unit === "inch") return Number((px / dpi).toFixed(2));
  if (unit === "cm") return Number(((px * MM_PER_INCH) / dpi / 10).toFixed(2));
  return Number(((px * MM_PER_INCH) / dpi).toFixed(1));
}

export function ResizePixelTool() {
  const [file, setFile] = useState<File | null>(null);
  const [source, setSource] = useState<{ width: number; height: number } | null>(null);
  const [unit, setUnit] = useState<Unit>("px");
  const [dpi, setDpi] = useState(300);
  const [width, setWidth] = useState<number>(600);
  const [height, setHeight] = useState<number>(600);
  const [lock, setLock] = useState(true);
  const [stretch, setStretch] = useState(false);
  const [format, setFormat] = useState<OutputFormat>("jpeg");
  const [maxKb, setMaxKb] = useState<number | "">("");
  const [result, setResult] = useState<{ url: string; blob: Blob; w: number; h: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const urlRef = useRef<string | null>(null);

  const ratio = source ? source.width / source.height : 1;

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
      setUnit("px");
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this image.");
    }
  };

  const changeUnit = (next: Unit) => {
    const wPx = toPx(width, unit, dpi);
    const hPx = toPx(height, unit, dpi);
    setUnit(next);
    setWidth(fromPx(wPx, next, dpi));
    setHeight(fromPx(hPx, next, dpi));
  };

  const changeWidth = (value: number) => {
    setWidth(value);
    if (lock && source) setHeight(Number((value / ratio).toFixed(unit === "px" ? 0 : 2)));
  };

  const changeHeight = (value: number) => {
    setHeight(value);
    if (lock && source) setWidth(Number((value * ratio).toFixed(unit === "px" ? 0 : 2)));
  };

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const img = await blobToImage(file);
      const targetW = toPx(width, unit, dpi);
      const targetH = toPx(height, unit, dpi);
      if (targetW < 1 || targetH < 1 || targetW > 12000 || targetH > 12000) {
        setError("Choose a size between 1 and 12000 pixels on each side.");
        return;
      }

      const { canvas, ctx } = newCanvas(targetW, targetH);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (stretch) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      } else {
        // Cover-fit and centre so faces keep their proportions.
        const scale = Math.max(targetW / img.naturalWidth, targetH / img.naturalHeight);
        const drawW = img.naturalWidth * scale;
        const drawH = img.naturalHeight * scale;
        ctx.drawImage(img, (targetW - drawW) / 2, (targetH - drawH) / 2, drawW, drawH);
      }

      let blob = await encodeToTarget(
        canvas,
        format,
        typeof maxKb === "number" && maxKb > 0 ? maxKb : undefined,
      );
      if (format === "jpeg") blob = await setJpegDpi(blob, dpi);

      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob, w: targetW, h: targetH });
      track("tool_used", { tool: "resize-image-pixel", unit, width: targetW, height: targetH });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not resize this image.");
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
            hint="JPG, PNG or WEBP — processed on your device"
            onFiles={(files) => void pick(files[0])}
          />
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {COMMON.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => {
                setUnit(c.unit);
                setWidth(c.w);
                setHeight(c.h);
                setLock(false);
              }}
              className="rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-xs text-neutral-700 hover:border-blue-300"
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <Field label="Unit">
            <select
              className={inputClass}
              value={unit}
              onChange={(e) => changeUnit(e.target.value as Unit)}
            >
              <option value="px">Pixels</option>
              <option value="cm">Centimetres</option>
              <option value="mm">Millimetres</option>
              <option value="inch">Inches</option>
            </select>
          </Field>
          <Field label={`Width (${unit})`}>
            <input
              type="number"
              min={0.1}
              step={unit === "px" ? 1 : 0.1}
              className={inputClass}
              value={width}
              onChange={(e) => changeWidth(Number(e.target.value))}
            />
          </Field>
          <Field label={`Height (${unit})`}>
            <input
              type="number"
              min={0.1}
              step={unit === "px" ? 1 : 0.1}
              className={inputClass}
              value={height}
              onChange={(e) => changeHeight(Number(e.target.value))}
            />
          </Field>
          <Field label="DPI">
            <select className={inputClass} value={dpi} onChange={(e) => setDpi(Number(e.target.value))}>
              <option value={96}>96 (screen)</option>
              <option value={200}>200</option>
              <option value={300}>300 (print)</option>
              <option value={600}>600</option>
            </select>
          </Field>
          <Field label="Max KB (optional)">
            <input
              type="number"
              min={2}
              className={inputClass}
              value={maxKb}
              placeholder="e.g. 100"
              onChange={(e) => setMaxKb(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </Field>
        </div>

        <div className="mt-3 flex flex-wrap gap-4 text-sm text-neutral-700">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={lock} onChange={(e) => setLock(e.target.checked)} />
            Lock aspect ratio
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={stretch} onChange={(e) => setStretch(e.target.checked)} />
            Stretch to fill (otherwise the edges are cropped)
          </label>
          <label className="flex items-center gap-2">
            Format
            <select
              className="rounded border border-neutral-300 px-2 py-1"
              value={format}
              onChange={(e) => setFormat(e.target.value as OutputFormat)}
            >
              <option value="jpeg">JPG</option>
              <option value="png">PNG</option>
              <option value="webp">WEBP</option>
            </select>
          </label>
        </div>

        <p className="mt-3 text-xs text-neutral-500">
          Output will be {toPx(width, unit, dpi)} × {toPx(height, unit, dpi)} px.
          {unit !== "px" && ` At ${dpi} DPI that is exactly the physical size you asked for.`}
        </p>

        <div className="mt-4">
          <PrimaryButton disabled={!file || busy} onClick={run}>
            {busy ? "Working…" : "Resize image"}
          </PrimaryButton>
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Result</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Resized image"
            className="mt-3 max-h-72 rounded-lg border border-neutral-200"
          />
          <p className="mt-2 text-sm text-neutral-600">
            {result.w} × {result.h} px · {formatBytes(result.blob.size)}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <PrimaryButton
              onClick={() => download(result.blob, `resized-${result.w}x${result.h}.${EXT[format]}`)}
            >
              Download
            </PrimaryButton>
            <Note>Aspect-ratio locks are the usual reason a portal rejects a &ldquo;correct&rdquo; size.</Note>
          </div>
        </Card>
      )}
    </div>
  );
}
