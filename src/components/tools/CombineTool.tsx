"use client";

import { useEffect, useRef, useState } from "react";
import { EXAMS } from "@/data/presets";
import { blobToImage, download, encodeToTarget, formatBytes, newCanvas } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

const LAYOUTS = [
  { id: "stack", label: "Photo on top, signature below" },
  { id: "side", label: "Photo left, signature right" },
] as const;

type Layout = (typeof LAYOUTS)[number]["id"];

/** Presets that carry both a photo and a signature spec can size the combined output. */
const COMBINABLE = EXAMS.filter((exam) => exam.specs.photo && exam.specs.signature);

export function CombineTool() {
  const [photo, setPhoto] = useState<File | null>(null);
  const [sign, setSign] = useState<File | null>(null);
  const [examSlug, setExamSlug] = useState(COMBINABLE[0]?.slug ?? "");
  const [layout, setLayout] = useState<Layout>("stack");
  const [maxKb, setMaxKb] = useState(50);
  const [result, setResult] = useState<{ url: string; blob: Blob } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const resultRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (resultRef.current) URL.revokeObjectURL(resultRef.current);
    };
  }, []);

  const exam = COMBINABLE.find((e) => e.slug === examSlug);

  const build = async () => {
    if (!photo || !sign || !exam?.specs.photo || !exam.specs.signature) return;
    setBusy(true);
    setError("");
    try {
      const [photoImg, signImg] = await Promise.all([blobToImage(photo), blobToImage(sign)]);
      const p = exam.specs.photo;
      const s = exam.specs.signature;
      const gap = 12;

      const width = layout === "stack" ? Math.max(p.widthPx, s.widthPx) : p.widthPx + gap + s.widthPx;
      const height = layout === "stack" ? p.heightPx + gap + s.heightPx : Math.max(p.heightPx, s.heightPx);
      const { canvas, ctx } = newCanvas(width, height);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);

      if (layout === "stack") {
        ctx.drawImage(photoImg, (width - p.widthPx) / 2, 0, p.widthPx, p.heightPx);
        ctx.drawImage(signImg, (width - s.widthPx) / 2, p.heightPx + gap, s.widthPx, s.heightPx);
      } else {
        ctx.drawImage(photoImg, 0, 0, p.widthPx, p.heightPx);
        ctx.drawImage(signImg, p.widthPx + gap, (height - s.heightPx) / 2, s.widthPx, s.heightPx);
      }

      const blob = await encodeToTarget(canvas, "jpeg", maxKb, Math.min(10, maxKb / 2));
      if (resultRef.current) URL.revokeObjectURL(resultRef.current);
      const url = URL.createObjectURL(blob);
      resultRef.current = url;
      setResult({ url, blob });
      track("tool_used", { tool: "combine", exam: examSlug, size_kb: Math.round(blob.size / 1024) });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="mb-3 text-sm font-semibold text-neutral-900">1. Photo</p>
          {photo ? (
            <p className="text-sm text-neutral-600">
              {photo.name} · {formatBytes(photo.size)}{" "}
              <button className="ml-2 text-blue-700 underline" onClick={() => setPhoto(null)}>
                change
              </button>
            </p>
          ) : (
            <FileDrop
              accept="image/*"
              hint="Already cropped to the exam photo size works best"
              onFiles={(files) => setPhoto(files[0])}
            />
          )}
        </Card>
        <Card>
          <p className="mb-3 text-sm font-semibold text-neutral-900">2. Signature</p>
          {sign ? (
            <p className="text-sm text-neutral-600">
              {sign.name} · {formatBytes(sign.size)}{" "}
              <button className="ml-2 text-blue-700 underline" onClick={() => setSign(null)}>
                change
              </button>
            </p>
          ) : (
            <FileDrop
              accept="image/*"
              hint="Signature on white paper, black or blue ink"
              onFiles={(files) => setSign(files[0])}
            />
          )}
        </Card>
      </div>

      <Card>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Exam / document">
            <select
              className={inputClass}
              value={examSlug}
              onChange={(e) => setExamSlug(e.target.value)}
            >
              {COMBINABLE.map((e) => (
                <option key={e.slug} value={e.slug}>
                  {e.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Layout">
            <select
              className={inputClass}
              value={layout}
              onChange={(e) => setLayout(e.target.value as Layout)}
            >
              {LAYOUTS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Maximum size (KB)">
            <input
              type="number"
              min={5}
              max={2000}
              className={inputClass}
              value={maxKb}
              onChange={(e) => setMaxKb(Number(e.target.value))}
            />
          </Field>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <PrimaryButton disabled={!photo || !sign || busy} onClick={build}>
            {busy ? "Combining…" : "Combine images"}
          </PrimaryButton>
          {exam?.specs.photo && exam.specs.signature && (
            <Note>
              Output: {exam.specs.photo.widthPx}×{exam.specs.photo.heightPx} photo +{" "}
              {exam.specs.signature.widthPx}×{exam.specs.signature.heightPx} signature
            </Note>
          )}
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
            alt="Combined photo and signature"
            className="mt-3 max-h-72 rounded-lg border border-neutral-200 bg-white"
          />
          <div className="mt-3 flex items-center gap-3">
            <PrimaryButton onClick={() => download(result.blob, `photo-signature-${examSlug}.jpg`)}>
              Download
            </PrimaryButton>
            <Note>{formatBytes(result.blob.size)}</Note>
          </div>
        </Card>
      )}
    </div>
  );
}
