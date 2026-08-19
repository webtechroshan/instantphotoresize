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

type Position = "bottom-right" | "bottom-left" | "top-right" | "top-left" | "centre" | "tiled";

const POSITIONS: { id: Position; label: string }[] = [
  { id: "bottom-right", label: "Bottom right" },
  { id: "bottom-left", label: "Bottom left" },
  { id: "top-right", label: "Top right" },
  { id: "top-left", label: "Top left" },
  { id: "centre", label: "Centre" },
  { id: "tiled", label: "Tiled across the whole image" },
];

function today() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
}

export function WatermarkTool() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("For official use only");
  const [addDate, setAddDate] = useState(false);
  const [position, setPosition] = useState<Position>("bottom-right");
  const [size, setSize] = useState(4);
  const [opacity, setOpacity] = useState(55);
  const [colour, setColour] = useState("#ffffff");
  const [rotate, setRotate] = useState(0);
  const [format, setFormat] = useState<OutputFormat>("jpeg");
  const [maxKb, setMaxKb] = useState<number | "">("");
  const [result, setResult] = useState<{ url: string; blob: Blob } | null>(null);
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
      const { canvas, ctx } = newCanvas(img.naturalWidth, img.naturalHeight);
      ctx.drawImage(img, 0, 0);

      const label = [text.trim(), addDate ? today() : ""].filter(Boolean).join("  ·  ");
      if (!label) {
        setError("Type some watermark text, or tick the date stamp.");
        return;
      }

      const fontPx = Math.max(12, (canvas.width * size) / 100);
      ctx.font = `600 ${fontPx}px system-ui, sans-serif`;
      ctx.fillStyle = colour;
      ctx.globalAlpha = opacity / 100;
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = fontPx / 6;
      const metrics = ctx.measureText(label);
      const pad = fontPx * 0.6;

      const draw = (x: number, y: number) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((rotate * Math.PI) / 180);
        ctx.fillText(label, 0, 0);
        ctx.restore();
      };

      if (position === "tiled") {
        const stepX = metrics.width + fontPx * 3;
        const stepY = fontPx * 4;
        for (let y = stepY; y < canvas.height + stepY; y += stepY) {
          for (let x = -stepX; x < canvas.width + stepX; x += stepX) {
            draw(x, y);
          }
        }
      } else if (position === "centre") {
        draw((canvas.width - metrics.width) / 2, canvas.height / 2);
      } else {
        const right = position.endsWith("right");
        const bottom = position.startsWith("bottom");
        draw(
          right ? canvas.width - metrics.width - pad : pad,
          bottom ? canvas.height - pad : fontPx + pad,
        );
      }
      ctx.globalAlpha = 1;

      const blob = await encodeToTarget(
        canvas,
        format,
        typeof maxKb === "number" && maxKb > 0 ? maxKb : undefined,
      );
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob });
      track("tool_used", { tool: "watermark-image", position });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not add the watermark.");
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
            hint="Photos, scanned documents or ID copies"
            onFiles={(files) => {
              setFile(files[0]);
              setResult(null);
            }}
          />
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Watermark text">
            <input
              className={inputClass}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. Submitted to SBI on ..."
            />
          </Field>
          <Field label="Position">
            <select
              className={inputClass}
              value={position}
              onChange={(e) => setPosition(e.target.value as Position)}
            >
              {POSITIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <Field label={`Text size · ${size}%`}>
            <input
              type="range"
              min={2}
              max={12}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </Field>
          <Field label={`Opacity · ${opacity}%`}>
            <input
              type="range"
              min={10}
              max={100}
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </Field>
          <Field label={`Rotation · ${rotate}°`}>
            <input
              type="range"
              min={-45}
              max={45}
              value={rotate}
              onChange={(e) => setRotate(Number(e.target.value))}
              className="mt-2 w-full"
            />
          </Field>
          <Field label="Colour">
            <select className={inputClass} value={colour} onChange={(e) => setColour(e.target.value)}>
              <option value="#ffffff">White</option>
              <option value="#111827">Black</option>
              <option value="#dc2626">Red</option>
              <option value="#2563eb">Blue</option>
            </select>
          </Field>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-neutral-700">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={addDate} onChange={(e) => setAddDate(e.target.checked)} />
            Add today&apos;s date, as printed by your device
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
          <label className="flex items-center gap-2">
            Max KB
            <input
              type="number"
              min={2}
              className="w-24 rounded border border-neutral-300 px-2 py-1"
              value={maxKb}
              onChange={(e) => setMaxKb(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </label>
        </div>

        <div className="mt-4">
          <PrimaryButton disabled={!file || busy} onClick={run}>
            {busy ? "Working…" : "Add watermark"}
          </PrimaryButton>
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
        <Note>
          A tiled watermark across an ID copy is the practical way to stop it being reused — write
          who you are giving it to and when.
        </Note>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Result</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Watermarked image"
            className="mt-3 max-h-80 rounded-lg border border-neutral-200"
          />
          <p className="mt-2 text-sm text-neutral-600">{formatBytes(result.blob.size)}</p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result.blob, `watermarked.${EXT[format]}`)}>
              Download
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
