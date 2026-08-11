"use client";

import { useEffect, useRef, useState } from "react";
import {
  EXT,
  blobToImage,
  download,
  encodeToTarget,
  formatBytes,
  newCanvas,
  type OutputFormat,
} from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

const KB_PRESETS = [10, 15, 20, 30, 50, 100, 200, 300, 500];

interface Result {
  url: string;
  blob: Blob;
  width: number;
  height: number;
}

export function ResizeKbTool() {
  const [file, setFile] = useState<File | null>(null);
  const [source, setSource] = useState<{ width: number; height: number } | null>(null);
  const [maxKb, setMaxKb] = useState(50);
  const [minKb, setMinKb] = useState<number | "">("");
  const [format, setFormat] = useState<OutputFormat>("jpeg");
  const [keepPixels, setKeepPixels] = useState(true);
  const [result, setResult] = useState<Result | null>(null);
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
      const { canvas, ctx } = newCanvas(img.naturalWidth, img.naturalHeight);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const floor = typeof minKb === "number" && minKb > 0 ? minKb : undefined;
      if (floor && floor >= maxKb) {
        setError("The minimum KB has to be smaller than the maximum.");
        return;
      }

      let blob = await encodeToTarget(canvas, format, maxKb, floor);
      let width = canvas.width;
      let height = canvas.height;

      // encodeToTarget only shrinks pixels as a last resort; if the user allows it we
      // scale down first, which keeps far more detail than crushing the quality.
      if (!keepPixels && blob.size / 1024 > maxKb) {
        let scale = 0.9;
        while (blob.size / 1024 > maxKb && scale > 0.2) {
          const small = newCanvas(canvas.width * scale, canvas.height * scale);
          small.ctx.drawImage(canvas, 0, 0, small.canvas.width, small.canvas.height);
          blob = await encodeToTarget(small.canvas, format, maxKb, floor);
          width = small.canvas.width;
          height = small.canvas.height;
          scale -= 0.1;
        }
      }

      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob, width, height });
      if (blob.size / 1024 > maxKb) {
        setError(
          `The smallest this image gets at full pixel size is ${formatBytes(blob.size)}. Untick "keep the original pixel size" to let the tool shrink it.`,
        );
      }
      track("tool_used", { tool: "resize-image-kb", maxKb, format });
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
            hint="JPG, PNG or WEBP — nothing is uploaded"
            onFiles={(files) => void pick(files[0])}
          />
        )}

        <div className="mt-4">
          <p className="text-sm font-medium text-neutral-700">Target size</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {KB_PRESETS.map((kb) => (
              <button
                key={kb}
                type="button"
                onClick={() => setMaxKb(kb)}
                className={`rounded-full border px-3 py-1.5 text-sm ${
                  maxKb === kb
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-neutral-300 bg-white text-neutral-700 hover:border-blue-300"
                }`}
              >
                {kb} KB
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Field label="Maximum KB">
            <input
              type="number"
              min={2}
              max={20000}
              className={inputClass}
              value={maxKb}
              onChange={(e) => setMaxKb(Number(e.target.value))}
            />
          </Field>
          <Field label="Minimum KB (optional)">
            <input
              type="number"
              min={1}
              max={20000}
              placeholder="forms with a lower limit"
              className={inputClass}
              value={minKb}
              onChange={(e) => setMinKb(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </Field>
          <Field label="Format">
            <select
              className={inputClass}
              value={format}
              onChange={(e) => setFormat(e.target.value as OutputFormat)}
            >
              <option value="jpeg">JPG</option>
              <option value="webp">WEBP</option>
              <option value="png">PNG (no KB control)</option>
            </select>
          </Field>
        </div>

        <label className="mt-3 flex items-center gap-2 text-sm text-neutral-700">
          <input
            type="checkbox"
            checked={keepPixels}
            onChange={(e) => setKeepPixels(e.target.checked)}
          />
          Keep the original pixel size (untick to let the tool shrink it if needed)
        </label>

        <div className="mt-4">
          <PrimaryButton disabled={!file || busy} onClick={run}>
            {busy ? "Working…" : `Resize to ${maxKb} KB`}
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
            {formatBytes(result.blob.size)} · {result.width} × {result.height} px
            {file ? ` · was ${formatBytes(file.size)}` : ""}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <PrimaryButton onClick={() => download(result.blob, `photo-${maxKb}kb.${EXT[format]}`)}>
              Download
            </PrimaryButton>
            <Note>Check the file properties before you upload — some portals round differently.</Note>
          </div>
        </Card>
      )}
    </div>
  );
}
