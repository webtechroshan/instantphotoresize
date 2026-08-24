"use client";

import { useEffect, useRef, useState } from "react";
import {
  EXT,
  MIME,
  blobToImage,
  releaseImage,
  canvasToBlob,
  download,
  encodeToTarget,
  formatBytes,
  newCanvas,
  uniqueName,
  zip,
  type OutputFormat,
} from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, SecondaryButton, inputClass } from "./ToolUI";

type Mode = "quality" | "target";

interface Item {
  name: string;
  originalSize: number;
  blob: Blob;
  url: string;
}

export function CompressTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [mode, setMode] = useState<Mode>("quality");
  const [quality, setQuality] = useState(70);
  const [targetKb, setTargetKb] = useState(100);
  const [format, setFormat] = useState<OutputFormat>("jpeg");
  const [scale, setScale] = useState(100);
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const urls = useRef<string[]>([]);

  useEffect(() => {
    const list = urls.current;
    return () => list.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const run = async () => {
    if (!files.length) return;
    setBusy(true);
    setError("");
    setItems([]);
    const done: Item[] = [];
    const used = new Set<string>();
    try {
      for (let i = 0; i < files.length; i++) {
        setProgress(`Compressing ${i + 1} of ${files.length}…`);
        const file = files[i];
        const img = await blobToImage(file);
        const factor = Math.max(10, Math.min(100, scale)) / 100;
        const { canvas, ctx } = newCanvas(img.naturalWidth * factor, img.naturalHeight * factor);
        if (format === "jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        releaseImage(img);

        const blob =
          mode === "target"
            ? await encodeToTarget(canvas, format, targetKb)
            : await canvasToBlob(canvas, MIME[format], format === "png" ? undefined : quality / 100);

        const url = URL.createObjectURL(blob);
        urls.current.push(url);
        const base = file.name.replace(/\.[^.]+$/, "");
        done.push({
          name: uniqueName(`${base}-compressed.${EXT[format]}`, used),
          originalSize: file.size,
          blob,
          url,
        });
      }
      setItems(done);
      track("tool_used", { tool: "compress-image", count: files.length, mode });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not compress these images.");
    } finally {
      setBusy(false);
      setProgress("");
    }
  };

  const totalBefore = items.reduce((sum, item) => sum + item.originalSize, 0);
  const totalAfter = items.reduce((sum, item) => sum + item.blob.size, 0);
  const saved = totalBefore ? Math.round((1 - totalAfter / totalBefore) * 100) : 0;

  return (
    <div className="space-y-4">
      <Card>
        <FileDrop
          accept="image/*"
          multiple
          hint="Add as many images as you like — they are all processed on your device"
          onFiles={(picked) => {
            setFiles((current) => [...current, ...picked]);
            setItems([]);
          }}
        />
        {files.length > 0 && (
          <div className="mt-3 flex items-center justify-between text-sm text-neutral-600">
            <span>
              {files.length} file{files.length > 1 ? "s" : ""} ·{" "}
              {formatBytes(files.reduce((sum, f) => sum + f.size, 0))}
            </span>
            <SecondaryButton onClick={() => setFiles([])}>Clear</SecondaryButton>
          </div>
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <Field label="Mode">
            <select className={inputClass} value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
              <option value="quality">Quality slider</option>
              <option value="target">Target KB per file</option>
            </select>
          </Field>
          {mode === "quality" ? (
            <Field label={`Quality · ${quality}%`}>
              <input
                type="range"
                min={10}
                max={95}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="mt-2 w-full"
              />
            </Field>
          ) : (
            <Field label="Target KB">
              <input
                type="number"
                min={2}
                className={inputClass}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value))}
              />
            </Field>
          )}
          <Field label="Scale down to %">
            <input
              type="number"
              min={10}
              max={100}
              className={inputClass}
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
            />
          </Field>
          <Field label="Format">
            <select
              className={inputClass}
              value={format}
              onChange={(e) => setFormat(e.target.value as OutputFormat)}
            >
              <option value="jpeg">JPG</option>
              <option value="webp">WEBP (smallest)</option>
              <option value="png">PNG</option>
            </select>
          </Field>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <PrimaryButton disabled={!files.length || busy} onClick={run}>
            {busy ? "Working…" : "Compress"}
          </PrimaryButton>
          {progress && <Note>{progress}</Note>}
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {items.length > 0 && (
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-neutral-900">
              {items.length} compressed · {formatBytes(totalBefore)} → {formatBytes(totalAfter)} (
              {saved}% smaller)
            </p>
            {items.length > 1 && (
              <PrimaryButton
                onClick={async () =>
                  download(
                    await zip(items.map((item) => ({ name: item.name, blob: item.blob }))),
                    "compressed-images.zip",
                  )
                }
              >
                Download all as ZIP
              </PrimaryButton>
            )}
          </div>
          <ul className="mt-4 divide-y divide-neutral-200">
            {items.map((item) => (
              <li key={item.name} className="flex items-center gap-3 py-2 text-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.url} alt="" className="h-12 w-12 rounded object-cover" />
                <span className="min-w-0 flex-1 truncate text-neutral-800">{item.name}</span>
                <span className="text-neutral-500">
                  {formatBytes(item.originalSize)} → {formatBytes(item.blob.size)}
                </span>
                <button
                  type="button"
                  className="text-blue-700 underline"
                  onClick={() => download(item.blob, item.name)}
                >
                  download
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
