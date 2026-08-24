"use client";

import { useState } from "react";
import { DOC_LABEL, EXAMS, specLabel, type DocType } from "@/data/presets";
import {
  blobToImage,
  download,
  encodeToTarget,
  formatBytes,
  newCanvas,
  releaseImage,
  uniqueName,
  zip,
} from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, SecondaryButton, inputClass } from "./ToolUI";

interface Done {
  name: string;
  blob: Blob;
}

export function BatchTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [examSlug, setExamSlug] = useState(EXAMS[0].slug);
  const [docType, setDocType] = useState<DocType>("photo");
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState<Done[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const exam = EXAMS.find((e) => e.slug === examSlug);
  const docTypes = Object.keys(exam?.specs ?? {}) as DocType[];
  const spec = exam?.specs[docTypes.includes(docType) ? docType : docTypes[0]];

  const run = async () => {
    if (!spec || !files.length) return;
    setBusy(true);
    setError("");
    setDone([]);
    const results: Done[] = [];
    const used = new Set<string>();
    try {
      for (let i = 0; i < files.length; i++) {
        const img = await blobToImage(files[i]);
        const aspect = spec.widthPx / spec.heightPx;
        // Centre crop to the target aspect, then scale to the exact pixel size.
        let cw = img.naturalWidth;
        let ch = cw / aspect;
        if (ch > img.naturalHeight) {
          ch = img.naturalHeight;
          cw = ch * aspect;
        }
        const { canvas, ctx } = newCanvas(spec.widthPx, spec.heightPx);
        ctx.fillStyle = spec.bgColor ?? "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
          img,
          (img.naturalWidth - cw) / 2,
          (img.naturalHeight - ch) / 2,
          cw,
          ch,
          0,
          0,
          canvas.width,
          canvas.height,
        );
        releaseImage(img);
        const blob = await encodeToTarget(canvas, spec.format, spec.maxKb, spec.minKb);
        const base = files[i].name.replace(/\.[^.]+$/, "");
        const name = `${base}-${spec.widthPx}x${spec.heightPx}.${spec.format === "png" ? "png" : "jpg"}`;
        results.push({ name: uniqueName(name, used), blob });
        setProgress(i + 1);
      }
      setDone(results);
      track("tool_used", { tool: "batch", count: results.length, exam: examSlug });
    } catch (e) {
      setError(e instanceof Error ? e.message : "One of the files could not be processed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <FileDrop
          accept="image/*"
          multiple
          hint="Add as many photos as you like — they are processed on your own computer"
          onFiles={(picked) => setFiles((prev) => [...prev, ...picked])}
        />
        {files.length > 0 && (
          <p className="mt-3 text-sm text-neutral-600">
            {files.length} file{files.length > 1 ? "s" : ""} ready ·{" "}
            <button className="text-blue-700 underline" onClick={() => setFiles([])}>
              clear
            </button>
          </p>
        )}
      </Card>

      <Card>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Exam / document">
            <select className={inputClass} value={examSlug} onChange={(e) => setExamSlug(e.target.value)}>
              {EXAMS.map((e) => (
                <option key={e.slug} value={e.slug}>
                  {e.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Type">
            <select
              className={inputClass}
              value={docTypes.includes(docType) ? docType : docTypes[0]}
              onChange={(e) => setDocType(e.target.value as DocType)}
            >
              {docTypes.map((t) => (
                <option key={t} value={t}>
                  {DOC_LABEL[t]}
                </option>
              ))}
            </select>
          </Field>
          <div className="self-end text-sm text-neutral-600">{spec && specLabel(spec)}</div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <PrimaryButton disabled={!files.length || busy} onClick={run}>
            {busy ? `Processing ${progress}/${files.length}…` : `Resize ${files.length || ""} photos`}
          </PrimaryButton>
          {done.length > 0 && (
            <SecondaryButton
              onClick={async () => download(await zip(done), `resized-${examSlug}.zip`)}
            >
              Download all as ZIP
            </SecondaryButton>
          )}
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {done.length > 0 && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">{done.length} images ready</p>
          <ul className="mt-2 divide-y divide-neutral-100 text-sm">
            {done.map((item) => (
              <li key={item.name} className="flex items-center justify-between py-2">
                <span className="truncate text-neutral-700">{item.name}</span>
                <span className="flex items-center gap-3">
                  <Note>{formatBytes(item.blob.size)}</Note>
                  <button
                    className="text-blue-700 underline"
                    onClick={() => download(item.blob, item.name)}
                  >
                    download
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
