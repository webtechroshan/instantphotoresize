"use client";

import { useEffect, useRef, useState } from "react";
import type { CropRect } from "@/lib/image";
import { centreCrop } from "@/lib/image";
import {
  EXT,
  blobToImage,
  download,
  encodeToTarget,
  formatBytes,
  newCanvas,
  releaseImage,
  type OutputFormat,
} from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";
import { FreeCropper } from "./FreeCropper";

const RATIOS: { id: string; label: string; value: number | null }[] = [
  { id: "free", label: "Free", value: null },
  { id: "1:1", label: "1:1 square", value: 1 },
  { id: "35:45", label: "3.5 × 4.5 passport", value: 35 / 45 },
  { id: "4:3", label: "4:3", value: 4 / 3 },
  { id: "3:4", label: "3:4 portrait", value: 3 / 4 },
  { id: "16:9", label: "16:9 / thumbnail", value: 16 / 9 },
  { id: "9:16", label: "9:16 story", value: 9 / 16 },
  { id: "2:3", label: "2:3", value: 2 / 3 },
  { id: "4:2", label: "4 × 2 signature", value: 2 },
];

export function CropTool() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [rect, setRect] = useState<CropRect | null>(null);
  const [ratioId, setRatioId] = useState("free");
  const [format, setFormat] = useState<OutputFormat>("jpeg");
  const [maxKb, setMaxKb] = useState<number | "">("");
  const [result, setResult] = useState<{ url: string; blob: Blob; w: number; h: number } | null>(null);
  const [error, setError] = useState("");
  const urlRef = useRef<string | null>(null);

  const aspect = RATIOS.find((r) => r.id === ratioId)?.value ?? null;

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  const replaceImage = (next: HTMLImageElement | null) => {
    setImage((current) => {
      if (current !== next) releaseImage(current);
      return next;
    });
  };

  const pick = async (file: File) => {
    setError("");
    setResult(null);
    try {
      const img = await blobToImage(file);
      replaceImage(img);
      setRect({
        x: img.naturalWidth * 0.1,
        y: img.naturalHeight * 0.1,
        width: img.naturalWidth * 0.8,
        height: img.naturalHeight * 0.8,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this image.");
    }
  };

  const applyRatio = (id: string) => {
    setRatioId(id);
    const value = RATIOS.find((r) => r.id === id)?.value ?? null;
    if (value && image) setRect(centreCrop(image.naturalWidth, image.naturalHeight, value));
  };

  const run = async () => {
    if (!image || !rect) return;
    setError("");
    try {
      const { canvas, ctx } = newCanvas(rect.width, rect.height);
      if (format === "jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(
        image,
        rect.x,
        rect.y,
        rect.width,
        rect.height,
        0,
        0,
        canvas.width,
        canvas.height,
      );
      const blob = await encodeToTarget(
        canvas,
        format,
        typeof maxKb === "number" && maxKb > 0 ? maxKb : undefined,
      );
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob, w: canvas.width, h: canvas.height });
      track("tool_used", { tool: "crop-image", ratio: ratioId });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not crop this image.");
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        {image ? (
          <div className="flex items-center justify-between gap-3 text-sm text-neutral-600">
            <span>
              {image.naturalWidth} × {image.naturalHeight} px
            </span>
            <button
              className="text-blue-700 underline"
              onClick={() => {
                replaceImage(null);
                setRect(null);
                setResult(null);
              }}
            >
              change image
            </button>
          </div>
        ) : (
          <FileDrop
            accept="image/*"
            hint="JPG, PNG or WEBP — nothing is uploaded"
            onFiles={(files) => void pick(files[0])}
          />
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {RATIOS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => applyRatio(r.id)}
              className={`rounded-full border px-3 py-1.5 text-sm ${
                ratioId === r.id
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-neutral-300 bg-white text-neutral-700 hover:border-blue-300"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </Card>

      {image && rect && (
        <Card>
          <FreeCropper image={image} rect={rect} aspect={aspect} onChange={setRect} />
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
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
            <Field label="Max KB (optional)">
              <input
                type="number"
                min={2}
                className={inputClass}
                value={maxKb}
                onChange={(e) => setMaxKb(e.target.value === "" ? "" : Number(e.target.value))}
              />
            </Field>
            <div className="flex items-end">
              <PrimaryButton onClick={run}>Crop image</PrimaryButton>
            </div>
          </div>
          <Note>
            Selection: {Math.round(rect.width)} × {Math.round(rect.height)} px
          </Note>
          <div className="mt-3">
            <ErrorNote>{error}</ErrorNote>
          </div>
        </Card>
      )}

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Cropped image</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Cropped result"
            className="mt-3 max-h-72 rounded-lg border border-neutral-200"
          />
          <p className="mt-2 text-sm text-neutral-600">
            {result.w} × {result.h} px · {formatBytes(result.blob.size)}
          </p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result.blob, `cropped.${EXT[format]}`)}>
              Download
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
