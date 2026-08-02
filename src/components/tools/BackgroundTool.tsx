"use client";

import { useEffect, useRef, useState } from "react";
import {
  blobToImage,
  download,
  encodeToTarget,
  formatBytes,
  newCanvas,
  replaceBackground,
} from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

const COLORS = [
  { hex: "#ffffff", label: "White" },
  { hex: "#dbe9fb", label: "Light blue" },
  { hex: "#a8c8ec", label: "Blue" },
  { hex: "#ededed", label: "Light grey" },
  { hex: "#d9f0dc", label: "Light green" },
];

export function BackgroundTool() {
  const [file, setFile] = useState<File | null>(null);
  const [color, setColor] = useState("#ffffff");
  const [tolerance, setTolerance] = useState(42);
  const [maxKb, setMaxKb] = useState(200);
  const [result, setResult] = useState<{ url: string; blob: Blob } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const run = async (source: File, hex: string, tol: number) => {
    setBusy(true);
    setError("");
    try {
      const img = await blobToImage(source);
      const { canvas, ctx } = newCanvas(img.naturalWidth, img.naturalHeight);
      ctx.drawImage(img, 0, 0);
      replaceBackground(canvas, hex, tol);
      const blob = await encodeToTarget(canvas, "jpeg", maxKb);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob });
      track("tool_used", { tool: "background", color: hex });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not process this image.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        {file ? (
          <p className="text-sm text-neutral-600">
            {file.name} · {formatBytes(file.size)}{" "}
            <button
              className="ml-2 text-blue-700 underline"
              onClick={() => {
                setFile(null);
                setResult(null);
              }}
            >
              change
            </button>
          </p>
        ) : (
          <FileDrop
            accept="image/*"
            hint="Works best with a plain wall behind you · nothing is uploaded"
            onFiles={(files) => {
              setFile(files[0]);
              run(files[0], color, tolerance);
            }}
          />
        )}

        {file && (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Field label="Background colour">
              <div className="flex flex-wrap gap-2">
                {COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    title={c.label}
                    onClick={() => {
                      setColor(c.hex);
                      run(file, c.hex, tolerance);
                    }}
                    style={{ background: c.hex }}
                    className={`h-9 w-9 rounded-lg border-2 ${
                      color === c.hex ? "border-blue-600" : "border-neutral-300"
                    }`}
                  />
                ))}
              </div>
            </Field>
            <Field label={`Edge sensitivity (${tolerance})`}>
              <input
                type="range"
                min={10}
                max={90}
                value={tolerance}
                className="w-full"
                onChange={(e) => setTolerance(Number(e.target.value))}
                onMouseUp={() => run(file, color, tolerance)}
                onTouchEnd={() => run(file, color, tolerance)}
              />
              <Note>Raise it if patches of background remain, lower it if your hair is eaten.</Note>
            </Field>
            <Field label="Maximum size (KB)">
              <input
                type="number"
                min={5}
                max={5000}
                className={inputClass}
                value={maxKb}
                onChange={(e) => setMaxKb(Number(e.target.value))}
                onBlur={() => run(file, color, tolerance)}
              />
            </Field>
          </div>
        )}
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">
            {busy ? "Processing…" : "Result"}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Photo with replaced background"
            className="mt-3 max-h-80 rounded-lg border border-neutral-200"
          />
          <div className="mt-3 flex items-center gap-3">
            <PrimaryButton onClick={() => download(result.blob, "photo-background.jpg")}>
              Download
            </PrimaryButton>
            <Note>{formatBytes(result.blob.size)}</Note>
          </div>
        </Card>
      )}
    </div>
  );
}
