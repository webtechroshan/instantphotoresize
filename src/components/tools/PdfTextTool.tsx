"use client";

import { useState } from "react";
import { extractText } from "@/lib/pdf";
import { download, formatBytes } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, FileDrop, Note, PrimaryButton, SecondaryButton } from "./ToolUI";

export function PdfTextTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<{ page: number; text: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const all = pages.map((page) => `--- Page ${page.page} ---\n${page.text}`).join("\n\n");

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    setPages([]);
    try {
      const out = await extractText(file, setProgress);
      setPages(out);
      if (out.every((page) => !page.text)) {
        setError(
          "This PDF has no text layer — it is a scan or a photo of a document, so there is nothing to copy. Text recognition on images is not something this tool does.",
        );
      }
      track("tool_used", { tool: "pdf-extract-text", pages: out.length });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this PDF.");
    } finally {
      setBusy(false);
      setProgress("");
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(all);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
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
            accept="application/pdf"
            hint="Works on PDFs that contain real text, not scans"
            onFiles={(files) => {
              setFile(files[0]);
              setPages([]);
            }}
          />
        )}
        <div className="mt-4">
          <PrimaryButton disabled={!file || busy} onClick={run}>
            {busy ? "Reading…" : "Extract text"}
          </PrimaryButton>
        </div>
        {progress && <Note>{progress}</Note>}
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {pages.length > 0 && (
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-neutral-900">
              {pages.length} page(s) · {all.length.toLocaleString()} characters
            </p>
            <div className="flex gap-2">
              <SecondaryButton onClick={copy}>{copied ? "Copied" : "Copy all"}</SecondaryButton>
              <PrimaryButton
                onClick={() =>
                  download(
                    new Blob([all], { type: "text/plain" }),
                    (file?.name.replace(/\.pdf$/i, "") ?? "pdf") + ".txt",
                  )
                }
              >
                Download .txt
              </PrimaryButton>
            </div>
          </div>
          <div className="mt-4 max-h-96 space-y-4 overflow-y-auto rounded-lg border border-neutral-200 bg-neutral-50 p-4">
            {pages.map((page) => (
              <div key={page.page}>
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  Page {page.page}
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-neutral-800">
                  {page.text || "(no text on this page)"}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
