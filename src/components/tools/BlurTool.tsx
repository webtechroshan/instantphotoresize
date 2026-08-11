"use client";

import { useEffect, useRef, useState } from "react";
import type { CropRect } from "@/lib/image";
import { EXT, blobToImage, download, encodeToTarget, formatBytes, newCanvas } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, SecondaryButton, inputClass } from "./ToolUI";
import { FreeCropper } from "./FreeCropper";

type Mode = "blur" | "pixelate" | "block";

/** Applies the chosen effect to one rectangle of the canvas. */
function hide(canvas: HTMLCanvasElement, area: CropRect, mode: Mode, strength: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const x = Math.round(area.x);
  const y = Math.round(area.y);
  const width = Math.round(area.width);
  const height = Math.round(area.height);
  if (width < 2 || height < 2) return;

  if (mode === "block") {
    ctx.fillStyle = "#111827";
    ctx.fillRect(x, y, width, height);
    return;
  }

  if (mode === "pixelate") {
    const cells = Math.max(2, Math.round(24 - strength / 6));
    const small = newCanvas(cells, Math.max(2, Math.round((cells * height) / width)));
    small.ctx.drawImage(canvas, x, y, width, height, 0, 0, small.canvas.width, small.canvas.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(small.canvas, 0, 0, small.canvas.width, small.canvas.height, x, y, width, height);
    ctx.imageSmoothingEnabled = true;
    return;
  }

  // Canvas filters only apply while drawing, so the region is redrawn through a blur.
  const region = newCanvas(width, height);
  region.ctx.drawImage(canvas, x, y, width, height, 0, 0, width, height);
  ctx.save();
  ctx.filter = `blur(${Math.max(2, strength / 4)}px)`;
  ctx.drawImage(region.canvas, x, y);
  ctx.restore();
}

export function BlurTool() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [rect, setRect] = useState<CropRect | null>(null);
  const [areas, setAreas] = useState<CropRect[]>([]);
  const [mode, setMode] = useState<Mode>("blur");
  const [strength, setStrength] = useState(60);
  const [maxKb, setMaxKb] = useState<number | "">("");
  const [result, setResult] = useState<{ url: string; blob: Blob } | null>(null);
  const [error, setError] = useState("");
  const urlRef = useRef<string | null>(null);

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  const pick = async (file: File) => {
    setError("");
    setResult(null);
    setAreas([]);
    try {
      const img = await blobToImage(file);
      setImage(img);
      setRect({
        x: img.naturalWidth * 0.25,
        y: img.naturalHeight * 0.25,
        width: img.naturalWidth * 0.4,
        height: img.naturalHeight * 0.2,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this image.");
    }
  };

  const run = async () => {
    if (!image) return;
    setError("");
    const all = rect ? [...areas, rect] : areas;
    if (!all.length) {
      setError("Position the box over what you want hidden first.");
      return;
    }
    try {
      const { canvas, ctx } = newCanvas(image.naturalWidth, image.naturalHeight);
      ctx.drawImage(image, 0, 0);
      all.forEach((area) => hide(canvas, area, mode, strength));
      const blob = await encodeToTarget(
        canvas,
        "jpeg",
        typeof maxKb === "number" && maxKb > 0 ? maxKb : undefined,
      );
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob });
      track("tool_used", { tool: "blur-image-part", mode, areas: all.length });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not process this image.");
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        {image ? (
          <div className="flex items-center justify-between gap-3 text-sm text-neutral-600">
            <span>
              {image.naturalWidth} × {image.naturalHeight} px · {areas.length} area(s) locked in
            </span>
            <SecondaryButton
              onClick={() => {
                setImage(null);
                setAreas([]);
                setResult(null);
              }}
            >
              Change image
            </SecondaryButton>
          </div>
        ) : (
          <FileDrop
            accept="image/*"
            hint="Hide an Aadhaar number, address, face or account number before you share a copy"
            onFiles={(files) => void pick(files[0])}
          />
        )}
      </Card>

      {image && rect && (
        <Card>
          <FreeCropper image={image} rect={rect} aspect={null} onChange={setRect} />
          <div className="mt-4 grid gap-4 sm:grid-cols-4">
            <Field label="Effect">
              <select className={inputClass} value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
                <option value="blur">Blur</option>
                <option value="pixelate">Pixelate</option>
                <option value="block">Solid block</option>
              </select>
            </Field>
            <Field label={`Strength · ${strength}`}>
              <input
                type="range"
                min={10}
                max={100}
                value={strength}
                disabled={mode === "block"}
                onChange={(e) => setStrength(Number(e.target.value))}
                className="mt-2 w-full"
              />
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
            <div className="flex items-end gap-2">
              <SecondaryButton
                onClick={() => {
                  setAreas((current) => [...current, rect]);
                }}
              >
                Add another area
              </SecondaryButton>
            </div>
          </div>
          <div className="mt-4">
            <PrimaryButton onClick={run}>Hide and preview</PrimaryButton>
          </div>
          <div className="mt-3">
            <ErrorNote>{error}</ErrorNote>
          </div>
          <Note>
            A solid block is the only one that is genuinely unrecoverable — heavy pixelation of a
            short number can sometimes be guessed.
          </Note>
        </Card>
      )}

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Result</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Image with hidden areas"
            className="mt-3 max-h-80 rounded-lg border border-neutral-200"
          />
          <p className="mt-2 text-sm text-neutral-600">{formatBytes(result.blob.size)}</p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result.blob, `hidden.${EXT.jpeg}`)}>
              Download
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
