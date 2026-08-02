"use client";

import { useState } from "react";
import { extractPages, mergePdfs, parsePageRange, pdfPageCount, rotatePdf } from "@/lib/pdf";
import { download, formatBytes } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, SecondaryButton, inputClass } from "./ToolUI";

export function PdfMergeTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [pageCount, setPageCount] = useState(0);
  const [range, setRange] = useState("");
  const [result, setResult] = useState<{ blob: Blob; name: string } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const add = async (picked: File[]) => {
    setFiles((prev) => [...prev, ...picked]);
    setError("");
    try {
      setPageCount(await pdfPageCount(picked[0]));
    } catch {
      setError("Could not read that PDF — it may be password protected.");
    }
  };

  const move = (index: number, delta: number) => {
    setFiles((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const guard = async (label: string, action: () => Promise<Blob>, name: string) => {
    setBusy(true);
    setError("");
    try {
      setResult({ blob: await action(), name });
      track("tool_used", { tool: "pdf_merge", action: label });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Operation failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <FileDrop
          accept="application/pdf"
          multiple
          hint="Add two or more PDFs to merge, or one to extract pages from"
          onFiles={add}
        />
        {files.length > 0 && (
          <ul className="mt-4 divide-y divide-neutral-100 text-sm">
            {files.map((file, i) => (
              <li key={`${file.name}-${i}`} className="flex items-center justify-between py-2">
                <span className="truncate text-neutral-700">
                  {i + 1}. {file.name}
                </span>
                <span className="flex items-center gap-2 text-neutral-500">
                  <Note>{formatBytes(file.size)}</Note>
                  <button onClick={() => move(i, -1)} aria-label="Move up" className="px-1.5">
                    ↑
                  </button>
                  <button onClick={() => move(i, 1)} aria-label="Move down" className="px-1.5">
                    ↓
                  </button>
                  <button
                    onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                    aria-label="Remove"
                    className="px-1.5 text-red-600"
                  >
                    ✕
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <div className="flex flex-wrap items-end gap-3">
          <PrimaryButton
            disabled={files.length < 2 || busy}
            onClick={() => guard("merge", () => mergePdfs(files), "merged.pdf")}
          >
            Merge {files.length > 1 ? `${files.length} PDFs` : "PDFs"}
          </PrimaryButton>
          <SecondaryButton
            onClick={() => files[0] && guard("rotate", () => rotatePdf(files[0], 90), "rotated.pdf")}
          >
            Rotate first PDF 90°
          </SecondaryButton>
        </div>

        {files.length > 0 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label={`Pages to extract from "${files[0].name}"${pageCount ? ` (1–${pageCount})` : ""}`}>
              <input
                className={inputClass}
                placeholder="e.g. 1-3, 5"
                value={range}
                onChange={(e) => setRange(e.target.value)}
              />
            </Field>
            <div className="pb-1">
              <PrimaryButton
                disabled={!range.trim() || busy}
                onClick={() =>
                  guard(
                    "extract",
                    () => extractPages(files[0], parsePageRange(range, pageCount || 9999)),
                    "extracted.pdf",
                  )
                }
              >
                Extract pages
              </PrimaryButton>
            </div>
          </div>
        )}
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">
            {result.name} · {formatBytes(result.blob.size)}
          </p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result.blob, result.name)}>
              Download
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
