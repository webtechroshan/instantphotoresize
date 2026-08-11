"use client";

import { useState } from "react";
import { PAGE_BOXES, resizePdfPages } from "@/lib/pdf";
import { download, formatBytes } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

const LABELS: Record<string, string> = {
  a4: "A4 — 210 × 297 mm",
  a5: "A5 — 148 × 210 mm",
  a3: "A3 — 297 × 420 mm",
  letter: "US Letter — 8.5 × 11 in",
  legal: "US Legal — 8.5 × 14 in",
};

export function PdfPageSizeTool() {
  const [file, setFile] = useState<File | null>(null);
  const [size, setSize] = useState("a4");
  const [margin, setMargin] = useState(24);
  const [landscape, setLandscape] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Blob | null>(null);

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const blob = await resizePdfPages(file, PAGE_BOXES[size], margin, landscape);
      setResult(blob);
      download(blob, file.name.replace(/\.pdf$/i, "") + `-${size}.pdf`);
      track("tool_used", { tool: "pdf-page-size", size, landscape });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not change the page size.");
    } finally {
      setBusy(false);
    }
  };

  return (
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
          hint="Mixed or odd page sizes are re-laid onto one standard size"
          onFiles={(files) => {
            setFile(files[0]);
            setResult(null);
          }}
        />
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Field label="Paper size">
          <select className={inputClass} value={size} onChange={(e) => setSize(e.target.value)}>
            {Object.keys(PAGE_BOXES).map((key) => (
              <option key={key} value={key}>
                {LABELS[key]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Margin (points)">
          <input
            type="number"
            min={0}
            max={120}
            className={inputClass}
            value={margin}
            onChange={(e) => setMargin(Number(e.target.value))}
          />
        </Field>
        <div className="flex items-end gap-3">
          <label className="flex items-center gap-2 text-sm text-neutral-700">
            <input
              type="checkbox"
              checked={landscape}
              onChange={(e) => setLandscape(e.target.checked)}
            />
            Landscape
          </label>
        </div>
      </div>

      <div className="mt-4">
        <PrimaryButton disabled={!file || busy} onClick={run}>
          {busy ? "Working…" : "Change page size"}
        </PrimaryButton>
      </div>
      {result && (
        <Note>
          Done — {formatBytes(result.size)}. Every page is centred and scaled to fit, so nothing is
          cut off.
        </Note>
      )}
      <div className="mt-3">
        <ErrorNote>{error}</ErrorNote>
      </div>
    </Card>
  );
}
