"use client";

import { useEffect, useRef, useState } from "react";
import {
  blobToImage,
  canvasToBlob,
  download,
  drawAdjusted,
  encodeToTarget,
  formatBytes,
  scanEffect,
} from "@/lib/tools";
import { imagesToPdf } from "@/lib/pdf";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, SecondaryButton, inputClass } from "./ToolUI";

const MODES = [
  { id: "scan", label: "Black & white scan" },
  { id: "grayscale", label: "Greyscale" },
  { id: "color", label: "Colour (clean up only)" },
] as const;

type Mode = (typeof MODES)[number]["id"];

export function ScanTool() {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<Mode>("scan");
  const [strength, setStrength] = useState(12);
  const [rotation, setRotation] = useState(0);
  const [maxKb, setMaxKb] = useState(300);
  const [result, setResult] = useState<{ url: string; blob: Blob } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const img = await blobToImage(file);
      const canvas = drawAdjusted(img, img.naturalWidth, img.naturalHeight, {
        rotation,
        brightness: mode === "color" ? 108 : 100,
        contrast: mode === "color" ? 118 : 100,
        grayscale: mode === "grayscale",
      });
      if (mode === "scan") scanEffect(canvas, strength);

      const blob = await encodeToTarget(canvas, "jpeg", maxKb);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob });
      track("tool_used", { tool: "scan", mode });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not process this image.");
    } finally {
      setBusy(false);
    }
  };

  const asPdf = async () => {
    if (!result) return;
    const img = await blobToImage(result.blob);
    const canvas = drawAdjusted(img, img.naturalWidth, img.naturalHeight, {
      rotation: 0,
      brightness: 100,
      contrast: 100,
      grayscale: false,
    });
    const jpeg = await canvasToBlob(canvas, "image/jpeg", 0.85);
    download(await imagesToPdf([jpeg], "a4"), "scan.pdf");
  };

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
            hint="Photograph the document flat, in even light · nothing is uploaded"
            onFiles={(files) => setFile(files[0])}
          />
        )}

        {file && (
          <>
            <div className="mt-4 grid gap-4 sm:grid-cols-4">
              <Field label="Mode">
                <select
                  className={inputClass}
                  value={mode}
                  onChange={(e) => setMode(e.target.value as Mode)}
                >
                  {MODES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={`Threshold (${strength})`}>
                <input
                  type="range"
                  min={2}
                  max={40}
                  value={strength}
                  className="w-full"
                  onChange={(e) => setStrength(Number(e.target.value))}
                />
                <Note>Lower keeps faint pencil marks, higher whitens the paper harder.</Note>
              </Field>
              <Field label="Maximum size (KB)">
                <input
                  type="number"
                  className={inputClass}
                  value={maxKb}
                  onChange={(e) => setMaxKb(Number(e.target.value))}
                />
              </Field>
              <div className="flex items-end pb-2">
                <SecondaryButton onClick={() => setRotation((r) => (r + 90) % 360)}>
                  Rotate ({rotation}°)
                </SecondaryButton>
              </div>
            </div>
            <div className="mt-4">
              <PrimaryButton disabled={busy} onClick={run}>
                {busy ? "Scanning…" : "Create scan"}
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
          <p className="text-sm font-semibold text-neutral-900">Scanned copy</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Scanned document"
            className="mt-3 max-h-96 rounded-lg border border-neutral-200"
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <PrimaryButton onClick={() => download(result.blob, "scan.jpg")}>
              Download JPG
            </PrimaryButton>
            <SecondaryButton onClick={asPdf}>Download as PDF</SecondaryButton>
            <Note>{formatBytes(result.blob.size)}</Note>
          </div>
        </Card>
      )}
    </div>
  );
}
