"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DOC_LABEL,
  EXAMS,
  type DocSpec,
  type DocType,
  type Exam,
  getExam,
  specLabel,
} from "@/data/presets";
import {
  buildPrintSheet,
  centreCrop,
  clampCrop,
  DEFAULT_OPTIONS,
  downloadBlob,
  fileToDataUrl,
  formatKb,
  loadImage,
  processImage,
  suggestCrop,
  type CropRect,
  type ProcessOptions,
  type ProcessResult,
} from "@/lib/image";
import { AD_SLOTS, SITE_URL, track } from "@/lib/analytics";
import { AdSlot } from "./AdSlot";
import { SignaturePad } from "./SignaturePad";
import { Cropper } from "./Cropper";

interface ResizerToolProps {
  initialExam?: string;
  initialDocType?: DocType;
}

interface CustomSpec {
  widthPx: number;
  heightPx: number;
  minKb: number;
  maxKb: number;
}

const CUSTOM = "__custom__";

interface FitState {
  key: string;
  base: CropRect | null;
  crop: CropRect | null;
  zoom: number;
}

export function ResizerTool({ initialExam, initialDocType }: ResizerToolProps) {
  const [examSlug, setExamSlug] = useState(initialExam ?? EXAMS[0].slug);
  const [selectedDocType, setSelectedDocType] = useState<DocType>(initialDocType ?? "photo");
  const [custom, setCustom] = useState<CustomSpec>({ widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50 });
  const [image, setImage] = useState<{ id: number; el: HTMLImageElement } | null>(null);
  const [fit, setFit] = useState<FitState>({ key: "", base: null, crop: null, zoom: 1 });
  const [options, setOptions] = useState<ProcessOptions>(DEFAULT_OPTIONS);
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [copies, setCopies] = useState(8);
  const [downloaded, setDownloaded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isCustom = examSlug === CUSTOM;
  const exam: Exam | undefined = isCustom ? undefined : getExam(examSlug);

  const availableDocTypes = useMemo<DocType[]>(
    () => (exam ? (Object.keys(exam.specs) as DocType[]) : ["photo"]),
    [exam],
  );
  const docType = availableDocTypes.includes(selectedDocType) ? selectedDocType : availableDocTypes[0];

  const spec: DocSpec = useMemo(() => {
    if (isCustom) {
      return {
        widthPx: Math.max(1, custom.widthPx),
        heightPx: Math.max(1, custom.heightPx),
        minKb: custom.minKb || undefined,
        maxKb: Math.max(1, custom.maxKb),
        format: "jpeg",
        bgColor: "#ffffff",
      };
    }
    return exam?.specs[docType] ?? EXAMS[0].specs.photo!;
  }, [isCustom, custom, exam, docType]);

  const aspect = spec.widthPx / spec.heightPx;
  const isSignature = docType === "signature" || docType === "thumb";

  // Re-fit the crop when the image or the target aspect ratio changes, without an effect.
  const fitKey = image ? `${image.id}:${aspect.toFixed(4)}` : "";
  if (fit.key !== fitKey) {
    const base = image ? centreCrop(image.el.naturalWidth, image.el.naturalHeight, aspect) : null;
    setFit({ key: fitKey, base, crop: base, zoom: 1 });
  }
  const crop = fit.crop;
  const zoom = fit.zoom;

  const setCrop = useCallback((next: CropRect) => setFit((f) => ({ ...f, crop: next })), []);

  const setZoom = useCallback(
    (nextZoom: number) => {
      setFit((f) => {
        if (!image || !f.base || !f.crop) return { ...f, zoom: nextZoom };
        const width = f.base.width / nextZoom;
        const height = width / aspect;
        const cx = f.crop.x + f.crop.width / 2;
        const cy = f.crop.y + f.crop.height / 2;
        return {
          ...f,
          zoom: nextZoom,
          crop: clampCrop(
            { x: cx - width / 2, y: cy - height / 2, width, height },
            image.el.naturalWidth,
            image.el.naturalHeight,
            aspect,
          ),
        };
      });
    },
    [image, aspect],
  );

  const autoFit = useCallback(
    async (img: HTMLImageElement) => {
      const suggested = await suggestCrop(img, spec, !isSignature);
      setFit((f) => ({ ...f, base: suggested, crop: suggested, zoom: 1 }));
    },
    [spec, isSignature],
  );

  const applyFile = useCallback(
    async (dataUrl: string) => {
      setError(null);
      setBusy(true);
      try {
        const img = await loadImage(dataUrl);
        setImage({ id: Date.now(), el: img });
        void autoFit(img);
        setOptions({ ...DEFAULT_OPTIONS, whitenBackground: isSignature, bgColor: spec.bgColor ?? "#ffffff" });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not load that image.");
      } finally {
        setBusy(false);
      }
    },
    [autoFit, isSignature, spec.bgColor],
  );

  const onFile = async (file: File | undefined | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG, WEBP or HEIC exported as JPG).");
      return;
    }
    track("upload_started", { doc_type: docType, exam: examSlug, size_kb: Math.round(file.size / 1024) });
    await applyFile(await fileToDataUrl(file));
  };

  // Live preview: re-render whenever crop, spec or adjustments change.
  useEffect(() => {
    if (!image || !crop) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const res = await processImage(image.el, crop, spec, options);
        if (cancelled) {
          URL.revokeObjectURL(res.url);
          return;
        }
        setResult((prev) => {
          if (prev) URL.revokeObjectURL(prev.url);
          return res;
        });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Processing failed.");
      }
    }, 120);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [image, crop, spec.widthPx, spec.heightPx, spec.minKb, spec.maxKb, spec.format, options]);

  const download = () => {
    if (!result) return;
    setDownloaded(true);
    const name = isCustom ? "custom" : `${examSlug}-${docType}`;
    downloadBlob(result.blob, `${name}-${spec.widthPx}x${spec.heightPx}.jpg`);
    track("download_success", {
      exam: examSlug,
      doc_type: docType,
      size_kb: Math.round(result.sizeKb),
      within_limit: result.withinLimit,
    });
  };

  /** Shares the file itself where the browser allows it, otherwise sends a WhatsApp link. */
  const share = async () => {
    if (!result) return;
    const name = `${isCustom ? "custom" : `${examSlug}-${docType}`}.jpg`;
    const file = new File([result.blob], name, { type: "image/jpeg" });
    track("share_click", { exam: examSlug, doc_type: docType });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] }).catch(() => undefined);
      return;
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        `I resized my exam photo free at ${SITE_URL} — exact px and KB, nothing uploaded.`,
      )}`,
      "_blank",
      "noopener",
    );
  };

  const downloadSheet = async () => {
    if (!result) return;
    setBusy(true);
    try {
      const sheet = await buildPrintSheet(result.blob, spec, copies);
      downloadBlob(sheet, `print-sheet-${copies}-copies.jpg`);
      track("print_sheet_download", { copies });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not build the print sheet.");
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setImage(null);
    setDownloaded(false);
    if (result) URL.revokeObjectURL(result.url);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-sm sm:col-span-2">
          <span className="mb-1 block font-medium text-neutral-700">Exam / document</span>
          <select
            value={examSlug}
            onChange={(e) => {
              setExamSlug(e.target.value);
              track("preset_selected", { exam: e.target.value });
            }}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2"
          >
            {EXAMS.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.name}
              </option>
            ))}
            <option value={CUSTOM}>Custom size (enter your own)</option>
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-neutral-700">Document type</span>
          <select
            value={docType}
            onChange={(e) => setSelectedDocType(e.target.value as DocType)}
            disabled={isCustom}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 disabled:bg-neutral-100"
          >
            {availableDocTypes.map((d) => (
              <option key={d} value={d}>
                {DOC_LABEL[d]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {isCustom && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(
            [
              ["widthPx", "Width (px)"],
              ["heightPx", "Height (px)"],
              ["minKb", "Min size (KB)"],
              ["maxKb", "Max size (KB)"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="text-sm">
              <span className="mb-1 block font-medium text-neutral-700">{label}</span>
              <input
                type="number"
                min={0}
                value={custom[key]}
                onChange={(e) => setCustom((c) => ({ ...c, [key]: Number(e.target.value) }))}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2"
              />
            </label>
          ))}
        </div>
      )}

      <div className="mt-4 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-900">
        <strong>Target:</strong> {specLabel(spec)}
        {spec.notes && <span className="block text-blue-800/80">{spec.notes}</span>}
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {!image && !drawing && (
        <div
          className="mt-4 rounded-xl border-2 border-dashed border-neutral-300 p-8 text-center"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            void onFile(e.dataTransfer.files?.[0]);
          }}
        >
          <p className="font-medium text-neutral-700">Drag &amp; drop your {DOC_LABEL[docType].toLowerCase()} here</p>
          <p className="mt-1 text-sm text-neutral-500">JPG, PNG or WEBP · processed on your device, never uploaded</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Choose file
            </button>
            {isSignature && (
              <button
                type="button"
                onClick={() => setDrawing(true)}
                className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-semibold"
              >
                Draw signature instead
              </button>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture={undefined}
            className="hidden"
            onChange={(e) => void onFile(e.target.files?.[0])}
          />
        </div>
      )}

      {drawing && (
        <div className="mt-4">
          <SignaturePad
            onDone={(dataUrl) => {
              setDrawing(false);
              void applyFile(dataUrl);
            }}
            onCancel={() => setDrawing(false)}
          />
        </div>
      )}

      {image && crop && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Cropper
              image={image.el}
              aspect={aspect}
              crop={crop}
              onChange={setCrop}
              showFaceGuide={!isSignature}
            />
            <div className="mt-4 space-y-3">
              <Slider label="Zoom" min={1} max={4} step={0.01} value={zoom} onChange={setZoom} suffix="×" />
              <Slider
                label="Rotate"
                min={-15}
                max={15}
                step={0.5}
                value={options.rotation}
                onChange={(v) => setOptions((o) => ({ ...o, rotation: v }))}
                suffix="°"
              />
              <Slider
                label="Brightness"
                min={60}
                max={160}
                step={1}
                value={options.brightness}
                onChange={(v) => setOptions((o) => ({ ...o, brightness: v }))}
                suffix="%"
              />
              <Slider
                label="Contrast"
                min={60}
                max={200}
                step={1}
                value={options.contrast}
                onChange={(v) => setOptions((o) => ({ ...o, contrast: v }))}
                suffix="%"
              />
              <label className="flex items-center gap-2 text-sm text-neutral-700">
                <input
                  type="checkbox"
                  checked={options.whitenBackground}
                  onChange={(e) => setOptions((o) => ({ ...o, whitenBackground: e.target.checked }))}
                />
                Clean background &amp; darken ink (best for signatures)
              </label>
              <div className="flex flex-wrap gap-2 pt-1">
                <button type="button" onClick={reset} className="rounded-lg border px-4 py-2 text-sm font-semibold">
                  Upload a different file
                </button>
                <button
                  type="button"
                  onClick={() => void autoFit(image.el)}
                  className="rounded-lg border px-4 py-2 text-sm font-semibold"
                >
                  Auto-fit again
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-neutral-500 uppercase">Live preview</h3>
            <div className="flex justify-center rounded-xl border border-neutral-200 bg-neutral-50 p-6">
              {result ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={result.url}
                  alt="Resized output preview"
                  width={spec.widthPx}
                  height={spec.heightPx}
                  className="max-h-64 w-auto border border-neutral-300 bg-white shadow"
                />
              ) : (
                <p className="py-10 text-sm text-neutral-500">Rendering…</p>
              )}
            </div>

            {result && (
              <dl className="space-y-1.5 text-sm">
                <Row label="Dimensions" value={`${spec.widthPx} × ${spec.heightPx} px`} ok />
                <Row
                  label="File size"
                  value={`${formatKb(result.sizeKb)} / limit ${spec.maxKb} KB`}
                  ok={result.withinLimit}
                />
                <Row label="Format" value={spec.format.toUpperCase()} ok />
              </dl>
            )}

            <button
              type="button"
              onClick={download}
              disabled={!result || busy}
              className="w-full rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              Download {DOC_LABEL[docType].toLowerCase()}
            </button>

            <button
              type="button"
              onClick={share}
              disabled={!result || busy}
              className="w-full rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 disabled:opacity-50"
            >
              Share on WhatsApp
            </button>

            {downloaded && (
              <div className="rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm text-emerald-800">
                Downloaded — check your Downloads folder.
                <AdSlot slot={AD_SLOTS.afterDownload} format="rectangle" className="mb-0" />
              </div>
            )}

            {!isSignature && (
              <div className="rounded-xl border border-neutral-200 p-4">
                <p className="text-sm font-semibold text-neutral-700">Printable sheet</p>
                <p className="mt-1 text-xs text-neutral-500">
                  Arrange copies on a 4×6 inch sheet to print at any photo shop.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <select
                    value={copies}
                    onChange={(e) => setCopies(Number(e.target.value))}
                    className="rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                  >
                    {[4, 6, 8, 12].map((n) => (
                      <option key={n} value={n}>
                        {n} copies
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={downloadSheet}
                    disabled={!result || busy}
                    className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-semibold disabled:opacity-50"
                  >
                    Download sheet
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Slider({
  label,
  min,
  max,
  step,
  value,
  onChange,
  suffix,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  suffix: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 flex justify-between text-neutral-700">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums text-neutral-500">
          {value}
          {suffix}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-blue-600"
      />
    </label>
  );
}

function Row({ label, value, ok }: { label: string; value: string; ok: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-neutral-100 pb-1.5">
      <dt className="text-neutral-500">{label}</dt>
      <dd className={ok ? "font-medium text-emerald-700" : "font-medium text-amber-700"}>
        {value} {ok ? "✓" : "!"}
      </dd>
    </div>
  );
}
