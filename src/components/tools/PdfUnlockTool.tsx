"use client";

import { useState } from "react";
import { unlockPdf } from "@/lib/pdf";
import { download, formatBytes } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

export function PdfUnlockTool() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Blob | null>(null);

  const run = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const blob = await unlockPdf(file, password, setProgress);
      setResult(blob);
      download(blob, file.name.replace(/\.pdf$/i, "") + "-unlocked.pdf");
      track("tool_used", { tool: "pdf-unlock" });
    } catch (e) {
      const message = e instanceof Error ? e.message : "Could not open this PDF.";
      setError(
        /password/i.test(message)
          ? "That password did not open the file. Check it and try again."
          : message,
      );
    } finally {
      setBusy(false);
      setProgress("");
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
          hint="Bank statements, salary slips and similar files that ask for a password"
          onFiles={(files) => {
            setFile(files[0]);
            setResult(null);
          }}
        />
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Password">
          <input
            type="password"
            autoComplete="off"
            className={inputClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="the password you already know"
          />
        </Field>
        <div className="flex items-end">
          <PrimaryButton disabled={!file || busy} onClick={run}>
            {busy ? "Working…" : "Remove password"}
          </PrimaryButton>
        </div>
      </div>

      {progress && <Note>{progress}</Note>}
      {result && <Note>Saved without a password — {formatBytes(result.size)}.</Note>}
      <div className="mt-3">
        <ErrorNote>{error}</ErrorNote>
      </div>
      <Note>
        This only removes a password you can already type. It cannot break, guess or recover an
        unknown password, and the file never leaves your device — which matters, because these are
        usually bank documents.
      </Note>
    </Card>
  );
}
