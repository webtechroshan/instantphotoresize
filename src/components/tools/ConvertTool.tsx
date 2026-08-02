"use client";

import { useEffect, useRef, useState } from "react";
import {
  EXT,
  blobToImage,
  download,
  drawAdjusted,
  encodeToTarget,
  formatBytes,
  setJpegDpi,
  type OutputFormat,
} from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, SecondaryButton, inputClass } from "./ToolUI";

export function ConvertTool() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<OutputFormat>("jpeg");
  const [maxKb, setMaxKb] = useState<number | "">(100);
  const [minKb, setMinKb] = useState<number | "">("");
  const [width, setWidth] = useState<number | "">("");
  const [height, setHeight] = useState<number | "">("");
  const [dpi, setDpi] = useState(300);
  const [rotation, setRotation] = useState(0);
  const [grayscale, setGrayscale] = useState(false);
  const [result, setResult] = useState<{ url: string; blob: Blob } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const pick = async (picked: File) => {
    setFile(picked);
    setResult(null);
    const img = await blobToImage(picked);
    setWidth(img.naturalWidth);
    setHeight(img.naturalHeight);
  };

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const img = await blobToImage(file);
      const targetW = typeof width === "number" && width > 0 ? width : img.naturalWidth;
      const targetH = typeof height === "number" && height > 0 ? height : img.naturalHeight;
      const canvas = drawAdjusted(img, targetW, targetH, {
        rotation,
        brightness: 100,
        contrast: 100,
        grayscale,
      });
      let blob = await encodeToTarget(
        canvas,
        format,
        typeof maxKb === "number" ? maxKb : undefined,
        typeof minKb === "number" ? minKb : undefined,
      );
      if (format === "jpeg") blob = await setJpegDpi(blob, dpi);

      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob });
      track("tool_used", { tool: "convert", format, size_kb: Math.round(blob.size / 1024) });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed.");
    } finally {
      setBusy(false);
    }
  };

  const overLimit =
    result && typeof maxKb === "number" && result.blob.size / 1024 > maxKb + 0.5;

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
            hint="JPG, PNG, WEBP, BMP · nothing is uploaded"
            onFiles={(files) => pick(files[0])}
          />
        )}

        {file && (
          <>
            <div className="mt-4 grid gap-4 sm:grid-cols-4">
              <Field label="Output format">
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
              <Field label="Width (px)">
                <input
                  type="number"
                  className={inputClass}
                  value={width}
                  onChange={(e) => setWidth(e.target.value === "" ? "" : Number(e.target.value))}
                />
              </Field>
              <Field label="Height (px)">
                <input
                  type="number"
                  className={inputClass}
                  value={height}
                  onChange={(e) => setHeight(e.target.value === "" ? "" : Number(e.target.value))}
                />
              </Field>
              <Field label="DPI (JPG only)">
                <select
                  className={inputClass}
                  value={dpi}
                  onChange={(e) => setDpi(Number(e.target.value))}
                >
                  <option value={72}>72</option>
                  <option value={200}>200</option>
                  <option value={300}>300</option>
                  <option value={600}>600</option>
                </select>
              </Field>
              <Field label="Maximum size (KB)">
                <input
                  type="number"
                  className={inputClass}
                  value={maxKb}
                  placeholder="no limit"
                  onChange={(e) => setMaxKb(e.target.value === "" ? "" : Number(e.target.value))}
                />
              </Field>
              <Field label="Minimum size (KB)">
                <input
                  type="number"
                  className={inputClass}
                  value={minKb}
                  placeholder="none"
                  onChange={(e) => setMinKb(e.target.value === "" ? "" : Number(e.target.value))}
                />
              </Field>
              <div className="flex items-end gap-2 pb-2">
                <SecondaryButton onClick={() => setRotation((r) => (r + 90) % 360)}>
                  Rotate 90° ({rotation}°)
                </SecondaryButton>
              </div>
              <label className="flex items-end gap-2 pb-3 text-sm text-neutral-700">
                <input
                  type="checkbox"
                  checked={grayscale}
                  onChange={(e) => setGrayscale(e.target.checked)}
                />
                Black &amp; white
              </label>
            </div>

            <div className="mt-4">
              <PrimaryButton disabled={busy} onClick={run}>
                {busy ? "Converting…" : "Convert"}
              </PrimaryButton>
            </div>
          </>
        )}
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
            alt="Converted image"
            className="mt-3 max-h-80 rounded-lg border border-neutral-200"
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <PrimaryButton onClick={() => download(result.blob, `converted.${EXT[format]}`)}>
              Download
            </PrimaryButton>
            <Note>{formatBytes(result.blob.size)}</Note>
          </div>
          {overLimit && (
            <p className="mt-2 text-xs text-amber-700">
              Could not reach {maxKb} KB without destroying the image — reduce the pixel dimensions
              and try again.
            </p>
          )}
        </Card>
      )}
    </div>
  );
}
