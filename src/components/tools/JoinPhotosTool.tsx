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

type Layout = "horizontal" | "vertical" | "grid";

export function JoinPhotosTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [layout, setLayout] = useState<Layout>("vertical");
  const [gap, setGap] = useState(12);
  const [background, setBackground] = useState("#ffffff");
  const [columns, setColumns] = useState(2);
  const [format, setFormat] = useState<OutputFormat>("jpeg");
  const [maxKb, setMaxKb] = useState<number | "">("");
  const [result, setResult] = useState<{ url: string; blob: Blob; w: number; h: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const urlRef = useRef<string | null>(null);

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= files.length) return;
    const next = [...files];
    [next[index], next[target]] = [next[target], next[index]];
    setFiles(next);
  };

  const run = async () => {
    if (files.length < 2) {
      setError("Add at least two images.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const images = await Promise.all(files.map((file) => blobToImage(file)));

      // Normalise on the smallest common edge so nothing is stretched.
      if (layout === "horizontal") {
        const height = Math.min(...images.map((img) => img.naturalHeight));
        const scaled = images.map((img) => ({
          img,
          w: Math.round((img.naturalWidth / img.naturalHeight) * height),
          h: height,
        }));
        const width = scaled.reduce((sum, s) => sum + s.w, 0) + gap * (scaled.length - 1);
        const { canvas, ctx } = newCanvas(width, height);
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        let x = 0;
        for (const s of scaled) {
          ctx.drawImage(s.img, x, 0, s.w, s.h);
          x += s.w + gap;
        }
        await finish(canvas);
        return;
      }

      if (layout === "vertical") {
        const width = Math.min(...images.map((img) => img.naturalWidth));
        const scaled = images.map((img) => ({
          img,
          w: width,
          h: Math.round((img.naturalHeight / img.naturalWidth) * width),
        }));
        const height = scaled.reduce((sum, s) => sum + s.h, 0) + gap * (scaled.length - 1);
        const { canvas, ctx } = newCanvas(width, height);
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        let y = 0;
        for (const s of scaled) {
          ctx.drawImage(s.img, 0, y, s.w, s.h);
          y += s.h + gap;
        }
        await finish(canvas);
        return;
      }

      const cols = Math.max(1, columns);
      const rows = Math.ceil(images.length / cols);
      const cellW = Math.min(...images.map((img) => img.naturalWidth));
      const cellH = Math.min(...images.map((img) => img.naturalHeight));
      const { canvas, ctx } = newCanvas(
        cols * cellW + gap * (cols - 1),
        rows * cellH + gap * (rows - 1),
      );
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      images.forEach((img, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const scale = Math.min(cellW / img.naturalWidth, cellH / img.naturalHeight);
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        ctx.drawImage(
          img,
          col * (cellW + gap) + (cellW - w) / 2,
          row * (cellH + gap) + (cellH - h) / 2,
          w,
          h,
        );
      });
      await finish(canvas);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not join these images.");
    } finally {
      setBusy(false);
    }
  };

  const finish = async (canvas: HTMLCanvasElement) => {
    const blob = await encodeToTarget(
      canvas,
      format,
      typeof maxKb === "number" && maxKb > 0 ? maxKb : undefined,
    );
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    const url = URL.createObjectURL(blob);
    urlRef.current = url;
    setResult({ url, blob, w: canvas.width, h: canvas.height });
    track("tool_used", { tool: "join-photos", layout, count: files.length });
  };

  return (
    <div className="space-y-4">
      <Card>
        <FileDrop
          accept="image/*"
          multiple
          hint="Front and back of an ID, a photo and a signature, or several pages"
          onFiles={(picked) => {
            setFiles((current) => [...current, ...picked]);
            setResult(null);
          }}
        />
        {files.length > 0 && (
          <ul className="mt-3 divide-y divide-neutral-200">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`} className="flex items-center gap-3 py-2 text-sm">
                <span className="w-5 text-neutral-400">{index + 1}</span>
                <span className="min-w-0 flex-1 truncate text-neutral-800">{file.name}</span>
                <span className="text-neutral-500">{formatBytes(file.size)}</span>
                <button className="text-blue-700 underline" onClick={() => move(index, -1)}>
                  up
                </button>
                <button className="text-blue-700 underline" onClick={() => move(index, 1)}>
                  down
                </button>
                <button
                  className="text-red-600 underline"
                  onClick={() => setFiles((current) => current.filter((_, i) => i !== index))}
                >
                  remove
                </button>
              </li>
            ))}
          </ul>
        )}
        {files.length > 0 && (
          <div className="mt-2">
            <SecondaryButton onClick={() => setFiles([])}>Clear all</SecondaryButton>
          </div>
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <Field label="Layout">
            <select
              className={inputClass}
              value={layout}
              onChange={(e) => setLayout(e.target.value as Layout)}
            >
              <option value="vertical">Stacked vertically</option>
              <option value="horizontal">Side by side</option>
              <option value="grid">Grid</option>
            </select>
          </Field>
          {layout === "grid" && (
            <Field label="Columns">
              <input
                type="number"
                min={1}
                max={6}
                className={inputClass}
                value={columns}
                onChange={(e) => setColumns(Number(e.target.value))}
              />
            </Field>
          )}
          <Field label="Gap (px)">
            <input
              type="number"
              min={0}
              max={200}
              className={inputClass}
              value={gap}
              onChange={(e) => setGap(Number(e.target.value))}
            />
          </Field>
          <Field label="Gap colour">
            <select
              className={inputClass}
              value={background}
              onChange={(e) => setBackground(e.target.value)}
            >
              <option value="#ffffff">White</option>
              <option value="#000000">Black</option>
              <option value="#e5e7eb">Light grey</option>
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

        <div className="mt-4 flex items-center gap-3">
          <PrimaryButton disabled={busy} onClick={run}>
            {busy ? "Working…" : "Join images"}
          </PrimaryButton>
          <label className="flex items-center gap-2 text-sm text-neutral-700">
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
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
        <Note>Many forms want one file containing both sides of an ID — this makes exactly that.</Note>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Result</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Joined images"
            className="mt-3 max-h-96 rounded-lg border border-neutral-200"
          />
          <p className="mt-2 text-sm text-neutral-600">
            {result.w} × {result.h} px · {formatBytes(result.blob.size)}
          </p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result.blob, `joined.${EXT[format]}`)}>
              Download
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
