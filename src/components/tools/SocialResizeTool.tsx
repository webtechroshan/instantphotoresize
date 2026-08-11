"use client";

import { useEffect, useRef, useState } from "react";
import { blobToImage, canvasToBlob, download, formatBytes, newCanvas, zip } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

interface Target {
  id: string;
  label: string;
  width: number;
  height: number;
  group: string;
}

const TARGETS: Target[] = [
  { id: "ig-square", label: "Instagram post (1:1)", width: 1080, height: 1080, group: "Instagram" },
  { id: "ig-portrait", label: "Instagram post (4:5)", width: 1080, height: 1350, group: "Instagram" },
  { id: "ig-story", label: "Instagram story / reel", width: 1080, height: 1920, group: "Instagram" },
  { id: "ig-profile", label: "Instagram profile", width: 320, height: 320, group: "Instagram" },
  { id: "yt-thumb", label: "YouTube thumbnail", width: 1280, height: 720, group: "YouTube" },
  { id: "yt-banner", label: "YouTube channel art", width: 2560, height: 1440, group: "YouTube" },
  { id: "fb-post", label: "Facebook post", width: 1200, height: 630, group: "Facebook" },
  { id: "fb-cover", label: "Facebook cover", width: 820, height: 312, group: "Facebook" },
  { id: "wa-status", label: "WhatsApp status", width: 1080, height: 1920, group: "WhatsApp" },
  { id: "wa-dp", label: "WhatsApp profile photo", width: 500, height: 500, group: "WhatsApp" },
  { id: "li-post", label: "LinkedIn post", width: 1200, height: 627, group: "LinkedIn" },
  { id: "li-banner", label: "LinkedIn banner", width: 1584, height: 396, group: "LinkedIn" },
  { id: "x-post", label: "X / Twitter post", width: 1600, height: 900, group: "X" },
  { id: "x-header", label: "X / Twitter header", width: 1500, height: 500, group: "X" },
  { id: "pin-pin", label: "Pinterest pin", width: 1000, height: 1500, group: "Pinterest" },
];

const GROUPS = Array.from(new Set(TARGETS.map((t) => t.group)));

interface Output {
  target: Target;
  url: string;
  blob: Blob;
}

export function SocialResizeTool() {
  const [file, setFile] = useState<File | null>(null);
  const [selected, setSelected] = useState<string[]>(["ig-square", "yt-thumb", "wa-status"]);
  const [fit, setFit] = useState<"cover" | "contain">("cover");
  const [background, setBackground] = useState("#ffffff");
  const [outputs, setOutputs] = useState<Output[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const urls = useRef<string[]>([]);

  useEffect(() => {
    const list = urls.current;
    return () => list.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const toggle = (id: string) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );

  const run = async () => {
    if (!file || !selected.length) {
      setError("Pick at least one size.");
      return;
    }
    setBusy(true);
    setError("");
    setOutputs([]);
    try {
      const img = await blobToImage(file);
      const done: Output[] = [];
      for (const target of TARGETS.filter((t) => selected.includes(t.id))) {
        const { canvas, ctx } = newCanvas(target.width, target.height);
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        const scale =
          fit === "cover"
            ? Math.max(target.width / img.naturalWidth, target.height / img.naturalHeight)
            : Math.min(target.width / img.naturalWidth, target.height / img.naturalHeight);
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        ctx.drawImage(img, (target.width - w) / 2, (target.height - h) / 2, w, h);
        const blob = await canvasToBlob(canvas, "image/jpeg", 0.9);
        const url = URL.createObjectURL(blob);
        urls.current.push(url);
        done.push({ target, url, blob });
      }
      setOutputs(done);
      track("tool_used", { tool: "social-resize", count: done.length });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not resize this image.");
    } finally {
      setBusy(false);
    }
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
            accept="image/*"
            hint="One image, every platform size — generated on your device"
            onFiles={(files) => {
              setFile(files[0]);
              setOutputs([]);
            }}
          />
        )}

        <div className="mt-4 space-y-3">
          {GROUPS.map((group) => (
            <div key={group}>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{group}</p>
              <div className="mt-1 flex flex-wrap gap-2">
                {TARGETS.filter((t) => t.group === group).map((target) => (
                  <button
                    key={target.id}
                    type="button"
                    onClick={() => toggle(target.id)}
                    className={`rounded-full border px-3 py-1.5 text-xs ${
                      selected.includes(target.id)
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-neutral-300 bg-white text-neutral-700 hover:border-blue-300"
                    }`}
                  >
                    {target.label} · {target.width}×{target.height}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Field label="Fit">
            <select
              className={inputClass}
              value={fit}
              onChange={(e) => setFit(e.target.value as "cover" | "contain")}
            >
              <option value="cover">Fill the frame (crop edges)</option>
              <option value="contain">Fit inside (add bars)</option>
            </select>
          </Field>
          <Field label="Bar colour">
            <select
              className={inputClass}
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              disabled={fit === "cover"}
            >
              <option value="#ffffff">White</option>
              <option value="#000000">Black</option>
              <option value="#2563eb">Brand blue</option>
            </select>
          </Field>
          <div className="flex items-end">
            <PrimaryButton disabled={!file || busy} onClick={run}>
              {busy ? "Working…" : `Generate ${selected.length} size(s)`}
            </PrimaryButton>
          </div>
        </div>
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
        <Note>Sizes are the current recommended dimensions; platforms change them occasionally.</Note>
      </Card>

      {outputs.length > 0 && (
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-neutral-900">{outputs.length} image(s) ready</p>
            <PrimaryButton
              onClick={async () =>
                download(
                  await zip(
                    outputs.map((output) => ({
                      name: `${output.target.id}-${output.target.width}x${output.target.height}.jpg`,
                      blob: output.blob,
                    })),
                  ),
                  "social-sizes.zip",
                )
              }
            >
              Download all as ZIP
            </PrimaryButton>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {outputs.map((output) => (
              <div key={output.target.id} className="rounded-lg border border-neutral-200 p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={output.url} alt={output.target.label} className="w-full rounded" />
                <p className="mt-2 text-xs text-neutral-500">
                  {output.target.label}
                  <br />
                  {output.target.width} × {output.target.height} · {formatBytes(output.blob.size)}
                </p>
                <button
                  type="button"
                  className="mt-1 text-sm text-blue-700 underline"
                  onClick={() =>
                    download(
                      output.blob,
                      `${output.target.id}-${output.target.width}x${output.target.height}.jpg`,
                    )
                  }
                >
                  download
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
