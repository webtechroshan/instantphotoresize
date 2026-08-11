"use client";

import { useEffect, useRef, useState } from "react";
import { organisePages, renderPdfPages } from "@/lib/pdf";
import { canvasToBlob, download, formatBytes } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, FileDrop, Note, PrimaryButton, SecondaryButton } from "./ToolUI";

interface Thumb {
  index: number;
  url: string;
  rotation: number;
}

export function PdfOrganiseTool() {
  const [file, setFile] = useState<File | null>(null);
  const [thumbs, setThumbs] = useState<Thumb[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const urls = useRef<string[]>([]);

  useEffect(() => {
    const list = urls.current;
    return () => list.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const load = async (picked: File) => {
    setBusy(true);
    setError("");
    setFile(picked);
    setThumbs([]);
    try {
      const canvases = await renderPdfPages(picked, 0.5, (page, total) =>
        setProgress(`Loading page ${page} of ${total}…`),
      );
      const list: Thumb[] = [];
      for (let i = 0; i < canvases.length; i++) {
        const blob = await canvasToBlob(canvases[i], "image/jpeg", 0.7);
        const url = URL.createObjectURL(blob);
        urls.current.push(url);
        list.push({ index: i, url, rotation: 0 });
      }
      setThumbs(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this PDF.");
    } finally {
      setBusy(false);
      setProgress("");
    }
  };

  const move = (position: number, direction: -1 | 1) => {
    const target = position + direction;
    if (target < 0 || target >= thumbs.length) return;
    const next = [...thumbs];
    [next[position], next[target]] = [next[target], next[position]];
    setThumbs(next);
  };

  const rotate = (position: number) =>
    setThumbs((current) =>
      current.map((thumb, i) =>
        i === position ? { ...thumb, rotation: (thumb.rotation + 90) % 360 } : thumb,
      ),
    );

  const remove = (position: number) =>
    setThumbs((current) => current.filter((_, i) => i !== position));

  const save = async () => {
    if (!file || !thumbs.length) return;
    setBusy(true);
    setError("");
    try {
      const blob = await organisePages(
        file,
        thumbs.map((thumb) => ({ index: thumb.index, rotation: thumb.rotation })),
      );
      download(blob, file.name.replace(/\.pdf$/i, "") + "-organised.pdf");
      track("tool_used", { tool: "pdf-organise", pages: thumbs.length });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save the PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        {file ? (
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-neutral-600">
            <span>
              {file.name} · {formatBytes(file.size)} · {thumbs.length} page(s) kept
            </span>
            <SecondaryButton
              onClick={() => {
                setFile(null);
                setThumbs([]);
              }}
            >
              Change PDF
            </SecondaryButton>
          </div>
        ) : (
          <FileDrop
            accept="application/pdf"
            hint="Reorder, rotate or delete pages — the file stays on your device"
            onFiles={(files) => void load(files[0])}
          />
        )}
        {progress && <Note>{progress}</Note>}
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {thumbs.length > 0 && (
        <Card>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {thumbs.map((thumb, position) => (
              <div key={`${thumb.index}-${position}`} className="rounded-lg border border-neutral-200 p-2">
                <div className="overflow-hidden rounded bg-neutral-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumb.url}
                    alt={`Page ${thumb.index + 1}`}
                    className="mx-auto max-h-40 transition-transform"
                    style={{ transform: `rotate(${thumb.rotation}deg)` }}
                  />
                </div>
                <p className="mt-2 text-xs text-neutral-500">
                  Position {position + 1} · was page {thumb.index + 1}
                </p>
                <div className="mt-1 flex flex-wrap gap-2 text-xs text-blue-700">
                  <button type="button" onClick={() => move(position, -1)} className="underline">
                    ←
                  </button>
                  <button type="button" onClick={() => move(position, 1)} className="underline">
                    →
                  </button>
                  <button type="button" onClick={() => rotate(position)} className="underline">
                    rotate
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(position)}
                    className="underline text-red-600"
                  >
                    delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <PrimaryButton disabled={busy} onClick={save}>
              {busy ? "Saving…" : "Save PDF"}
            </PrimaryButton>
          </div>
          <Note>
            Pages are copied without being re-encoded, so text stays selectable and nothing loses
            quality.
          </Note>
        </Card>
      )}
    </div>
  );
}
