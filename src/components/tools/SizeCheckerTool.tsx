"use client";

import { useState } from "react";
import Link from "next/link";
import { EXAMS, type DocType } from "@/data/presets";
import { blobToImage, formatBytes } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, inputClass } from "./ToolUI";

interface Info {
  name: string;
  bytes: number;
  width: number;
  height: number;
  type: string;
  dpi: number | null;
}

/** JPEG stores its density in the APP0/JFIF segment; PNG and WEBP are read as unknown. */
async function readDpi(file: File): Promise<number | null> {
  const bytes = new Uint8Array(await file.slice(0, 64).arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  for (let i = 2; i < bytes.length - 12; i++) {
    if (bytes[i] === 0xff && bytes[i + 1] === 0xe0) {
      const units = bytes[i + 11];
      const x = (bytes[i + 12] << 8) | bytes[i + 13];
      if (!x) return null;
      // units 1 = pixels per inch, 2 = pixels per centimetre.
      return units === 2 ? Math.round(x * 2.54) : x;
    }
  }
  return null;
}

export function SizeCheckerTool() {
  const [info, setInfo] = useState<Info | null>(null);
  const [examSlug, setExamSlug] = useState("");
  const [docType, setDocType] = useState<DocType>("photo");
  const [error, setError] = useState("");

  const exam = EXAMS.find((item) => item.slug === examSlug);
  const spec = exam?.specs[docType];

  const inspect = async (file: File) => {
    setError("");
    try {
      const img = await blobToImage(file);
      setInfo({
        name: file.name,
        bytes: file.size,
        width: img.naturalWidth,
        height: img.naturalHeight,
        type: file.type || "unknown",
        dpi: await readDpi(file),
      });
      track("tool_used", { tool: "photo-size-checker" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this image.");
    }
  };

  const checks =
    info && spec
      ? [
          {
            label: "Width",
            ok: info.width === spec.widthPx,
            detail: `${info.width} px — needs ${spec.widthPx} px`,
          },
          {
            label: "Height",
            ok: info.height === spec.heightPx,
            detail: `${info.height} px — needs ${spec.heightPx} px`,
          },
          {
            label: "Maximum size",
            ok: info.bytes / 1024 <= spec.maxKb,
            detail: `${formatBytes(info.bytes)} — limit ${spec.maxKb} KB`,
          },
          {
            label: "Minimum size",
            ok: !spec.minKb || info.bytes / 1024 >= spec.minKb,
            detail: spec.minKb ? `needs at least ${spec.minKb} KB` : "no minimum",
          },
          {
            label: "Format",
            ok: info.type.includes(spec.format === "jpeg" ? "jpeg" : "png"),
            detail: `${info.type} — needs ${spec.format.toUpperCase()}`,
          },
        ]
      : [];

  const failing = checks.filter((check) => !check.ok);

  return (
    <div className="space-y-4">
      <Card>
        <FileDrop
          accept="image/*"
          hint="Nothing is uploaded — the file is inspected in your browser"
          onFiles={(files) => void inspect(files[0])}
        />
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
      </Card>

      {info && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">What this file actually is</p>
          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["File name", info.name],
              ["Dimensions", `${info.width} × ${info.height} px`],
              ["File size", formatBytes(info.bytes)],
              ["Format", info.type],
              ["Aspect ratio", (info.width / info.height).toFixed(3)],
              ["DPI in the file", info.dpi ? `${info.dpi}` : "not recorded"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-neutral-200 p-3">
                <dt className="text-xs uppercase tracking-wide text-neutral-500">{label}</dt>
                <dd className="mt-1 break-words font-medium text-neutral-900">{value}</dd>
              </div>
            ))}
          </dl>
          <Note>
            Physical size at the recorded DPI:{" "}
            {info.dpi
              ? `${((info.width / info.dpi) * 25.4).toFixed(1)} × ${((info.height / info.dpi) * 25.4).toFixed(1)} mm`
              : "unknown, because no DPI is stored in the file"}
          </Note>
        </Card>
      )}

      {info && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Check it against an exam</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field label="Exam or application">
              <select
                className={inputClass}
                value={examSlug}
                onChange={(e) => setExamSlug(e.target.value)}
              >
                <option value="">Select…</option>
                {EXAMS.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.shortName}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Document">
              <select
                className={inputClass}
                value={docType}
                onChange={(e) => setDocType(e.target.value as DocType)}
              >
                <option value="photo">Photo</option>
                <option value="signature">Signature</option>
                <option value="thumb">Thumb impression</option>
              </select>
            </Field>
          </div>

          {exam && !spec && (
            <Note>{exam.shortName} does not publish a separate {docType} specification.</Note>
          )}

          {spec && (
            <>
              <ul className="mt-4 space-y-2">
                {checks.map((check) => (
                  <li
                    key={check.label}
                    className={`flex items-start gap-3 rounded-lg border p-3 text-sm ${
                      check.ok
                        ? "border-green-200 bg-green-50 text-green-900"
                        : "border-red-200 bg-red-50 text-red-900"
                    }`}
                  >
                    <span className="font-semibold">{check.ok ? "Pass" : "Fix"}</span>
                    <span>
                      <strong>{check.label}:</strong> {check.detail}
                    </span>
                  </li>
                ))}
              </ul>
              {failing.length > 0 && (
                <Note>
                  <Link className="text-blue-700 underline" href={`/exam/${exam?.slug}`}>
                    Open the {exam?.shortName} resizer
                  </Link>{" "}
                  to fix all of this in one step.
                </Note>
              )}
            </>
          )}
        </Card>
      )}
    </div>
  );
}
