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
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, SecondaryButton, inputClass } from "./ToolUI";

/** Rotates, flips and straightens in one pass, cropping the corners a tilt would expose. */
function transform(
  img: HTMLImageElement,
  quarter: number,
  tilt: number,
  flipH: boolean,
  flipV: boolean,
) {
  const swapped = quarter % 180 !== 0;
  const baseW = swapped ? img.naturalHeight : img.naturalWidth;
  const baseH = swapped ? img.naturalWidth : img.naturalHeight;

  // A tilt needs the image scaled up so the rotated rectangle still covers the frame.
  const radians = (Math.abs(tilt) * Math.PI) / 180;
  const cover =
    Math.cos(radians) + (Math.max(baseW, baseH) / Math.min(baseW, baseH)) * Math.sin(radians);

  const { canvas, ctx } = newCanvas(baseW, baseH);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.translate(baseW / 2, baseH / 2);
  ctx.rotate(((quarter + tilt) * Math.PI) / 180);
  ctx.scale(flipH ? -cover : cover, flipV ? -cover : cover);
  ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
  return canvas;
}

export function RotateTool() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [quarter, setQuarter] = useState(0);
  const [tilt, setTilt] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [format, setFormat] = useState<OutputFormat>("jpeg");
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
    try {
      setImage(await blobToImage(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this image.");
    }
  };

  const run = async () => {
    if (!image) return;
    setError("");
    try {
      const canvas = transform(image, quarter, tilt, flipH, flipV);
      const blob = await encodeToTarget(
        canvas,
        format,
        typeof maxKb === "number" && maxKb > 0 ? maxKb : undefined,
      );
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob });
      track("tool_used", { tool: "rotate-image", quarter, tilt });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not rotate this image.");
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        {image ? (
          <>
            <div className="flex items-center justify-center overflow-hidden rounded-xl bg-neutral-900 p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt="Preview"
                className="max-h-72 transition-transform"
                style={{
                  transform: `rotate(${quarter + tilt}deg) scaleX(${flipH ? -1 : 1}) scaleY(${
                    flipV ? -1 : 1
                  })`,
                }}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <SecondaryButton onClick={() => setQuarter((q) => (q + 270) % 360)}>
                Rotate left
              </SecondaryButton>
              <SecondaryButton onClick={() => setQuarter((q) => (q + 90) % 360)}>
                Rotate right
              </SecondaryButton>
              <SecondaryButton onClick={() => setFlipH((f) => !f)}>Flip horizontally</SecondaryButton>
              <SecondaryButton onClick={() => setFlipV((f) => !f)}>Flip vertically</SecondaryButton>
              <SecondaryButton
                onClick={() => {
                  setQuarter(0);
                  setTilt(0);
                  setFlipH(false);
                  setFlipV(false);
                }}
              >
                Reset
              </SecondaryButton>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <Field label={`Straighten · ${tilt}°`}>
                <input
                  type="range"
                  min={-15}
                  max={15}
                  step={0.5}
                  value={tilt}
                  onChange={(e) => setTilt(Number(e.target.value))}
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
              <Field label="Max KB (optional)">
                <input
                  type="number"
                  min={2}
                  className={inputClass}
                  value={maxKb}
                  onChange={(e) => setMaxKb(e.target.value === "" ? "" : Number(e.target.value))}
                />
              </Field>
            </div>

            <div className="mt-4">
              <PrimaryButton onClick={run}>Apply and preview</PrimaryButton>
            </div>
          </>
        ) : (
          <FileDrop
            accept="image/*"
            hint="A sideways phone photo, or a document scanned at an angle"
            onFiles={(files) => void pick(files[0])}
          />
        )}
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
        <Note>
          Straightening zooms in slightly so the tilted corners do not leave white triangles.
        </Note>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Result</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Rotated image"
            className="mt-3 max-h-80 rounded-lg border border-neutral-200"
          />
          <p className="mt-2 text-sm text-neutral-600">{formatBytes(result.blob.size)}</p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result.blob, `rotated.${EXT[format]}`)}>
              Download
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
