"use client";

import { useState } from "react";
import { compressPdf } from "@/lib/pdf";
import { download, formatBytes } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

const TARGETS = [50, 100, 200, 300, 500, 1024];

export function PdfCompressTool() {
  const [file, setFile] = useState<File | null>(null);
  const [targetKb, setTargetKb] = useState(200);
  const [status, setStatus] = useState("");
  const [result, setResult] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const { blob } = await compressPdf(file, targetKb, setStatus);
      // Rasterising a text-only PDF can make it bigger; never hand back a worse file.
      setResult(blob.size < file.size ? blob : file);
      setStatus("");
      track("tool_used", { tool: "pdf_compress", size_kb: Math.round(blob.size / 1024) });
    } catch (e) {
      setError(
        e instanceof Error
          ? `${e.message} — password-protected PDFs cannot be compressed.`
          : "Could not read this PDF.",
      );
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
            accept="application/pdf"
            hint="Your PDF is opened inside the browser and never uploaded"
            onFiles={(files) => setFile(files[0])}
          />
        )}

        {file && (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Target size (KB)">
              <input
                type="number"
                min={20}
                className={inputClass}
                value={targetKb}
                onChange={(e) => setTargetKb(Number(e.target.value))}
              />
            </Field>
            <div className="flex flex-wrap items-end gap-2 pb-1">
              {TARGETS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTargetKb(t)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    targetKb === t
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-neutral-300 text-neutral-600"
                  }`}
                >
                  {t >= 1024 ? "1 MB" : `${t} KB`}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 flex items-center gap-3">
          <PrimaryButton disabled={!file || busy} onClick={run}>
            {busy ? "Compressing…" : "Compress PDF"}
          </PrimaryButton>
          {status && <Note>{status}</Note>}
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {result && file && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">
            {result === (file as Blob)
              ? `Already ${formatBytes(file.size)} — compressing further would only make it larger.`
              : `${formatBytes(file.size)} → ${formatBytes(result.size)}${
                  result.size / 1024 > targetKb ? " (smallest achievable)" : ""
                }`}
          </p>
          <div className="mt-3">
            <PrimaryButton
              onClick={() => download(result, file.name.replace(/\.pdf$/i, "") + "-compressed.pdf")}
            >
              Download PDF
            </PrimaryButton>
          </div>
          <p className="mt-2 text-xs text-neutral-500">
            Pages are re-rendered as images, so text in the output is no longer selectable — which
            is what upload portals expect from a scanned document.
          </p>
        </Card>
      )}
    </div>
  );
}
