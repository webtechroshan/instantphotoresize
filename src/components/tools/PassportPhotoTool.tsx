"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Cropper } from "@/components/Cropper";
import { PAPER_SIZES, PHOTO_SIZES, getPaperSize, getPhotoSize } from "@/data/photoSizes";
import { clampCrop, suggestCrop, type CropRect } from "@/lib/image";
import {
  blobToImage,
  buildSheet,
  canvasToBlob,
  download,
  encodeToTarget,
  formatBytes,
  mmToPx,
  newCanvas,
  releaseImage,
  replaceBackground,
  setJpegDpi,
  sheetCapacity,
} from "@/lib/tools";
import { imagesToPdf } from "@/lib/pdf";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, SecondaryButton, inputClass } from "./ToolUI";

type Background = "keep" | "#ffffff" | "#dbe9ff" | "#f0f0f0";

const BACKGROUNDS: { id: Background; label: string }[] = [
  { id: "keep", label: "Keep as it is" },
  { id: "#ffffff", label: "Plain white" },
  { id: "#dbe9ff", label: "Light blue" },
  { id: "#f0f0f0", label: "Light grey" },
];

const CUSTOM = "custom";

interface Output {
  url: string;
  blob: Blob;
  widthPx: number;
  heightPx: number;
}

interface Sheet {
  url: string;
  blob: Blob;
  placed: number;
  capacity: number;
}

export function PassportPhotoTool() {
  const [image, setImage] = useState<{ id: number; el: HTMLImageElement } | null>(null);
  const [sizeId, setSizeId] = useState(PHOTO_SIZES[0].id);
  const [customMm, setCustomMm] = useState({ w: 35, h: 45 });
  const [dpi, setDpi] = useState(300);
  const [maxKb, setMaxKb] = useState<number | "">("");
  const [background, setBackground] = useState<Background>("keep");
  const [tolerance, setTolerance] = useState(38);
  const [zoom, setZoom] = useState(1);
  const [crop, setCrop] = useState<CropRect | null>(null);
  const [baseCrop, setBaseCrop] = useState<CropRect | null>(null);
  const [photo, setPhoto] = useState<Output | null>(null);
  const [paperId, setPaperId] = useState(PAPER_SIZES[0].id);
  const [copies, setCopies] = useState(8);
  const [guides, setGuides] = useState(true);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const urls = useRef<string[]>([]);

  const preset = getPhotoSize(sizeId);
  const widthMm = preset ? preset.widthMm : customMm.w;
  const heightMm = preset ? preset.heightMm : customMm.h;
  const aspect = widthMm / heightMm;
  const outWidth = mmToPx(widthMm, dpi);
  const outHeight = mmToPx(heightMm, dpi);
  const paperSize = getPaperSize(paperId);
  const sheetFits = paperSize
    ? sheetCapacity({
        paperWidthMm: paperSize.widthMm,
        paperHeightMm: paperSize.heightMm,
        cellWidthMm: widthMm,
        cellHeightMm: heightMm,
        dpi,
        gapMm: 2,
        marginMm: 4,
      })
    : { columns: 1, rows: 1, capacity: 1 };
  const copyChoices = [4, 6, 8, 12, 16, 20, 24, 32, 48].filter((n) => n <= sheetFits.capacity);
  if (!copyChoices.includes(sheetFits.capacity)) copyChoices.push(sheetFits.capacity);

  useEffect(() => {
    const list = urls.current;
    return () => list.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const remember = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    urls.current.push(url);
    return url;
  };

  const reFit = useCallback(async (el: HTMLImageElement, wMm: number, hMm: number) => {
    const start = await suggestCrop(
      el,
      { widthPx: mmToPx(wMm, 300), heightPx: mmToPx(hMm, 300), minKb: 0, maxKb: 1000, format: "jpeg" },
      true,
    );
    setBaseCrop(start);
    setCrop(start);
    setZoom(1);
  }, []);

  const pick = async (file: File) => {
    setError("");
    setPhoto(null);
    setSheet(null);
    try {
      const el = await blobToImage(file);
      setImage({ id: Date.now(), el });
      await reFit(el, widthMm, heightMm);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this image.");
    }
  };

  /** Any change to the requested shape invalidates the current crop and outputs. */
  const changeShape = (nextWidthMm: number, nextHeightMm: number, apply: () => void) => {
    apply();
    setPhoto(null);
    setSheet(null);
    if (image) void reFit(image.el, nextWidthMm, nextHeightMm);
  };

  const applyZoom = (next: number) => {
    setZoom(next);
    if (!image || !baseCrop || !crop) return;
    const width = baseCrop.width / next;
    const height = width / aspect;
    const cx = crop.x + crop.width / 2;
    const cy = crop.y + crop.height / 2;
    setCrop(
      clampCrop(
        { x: cx - width / 2, y: cy - height / 2, width, height },
        image.el.naturalWidth,
        image.el.naturalHeight,
        aspect,
      ),
    );
  };

  const makePhoto = async (): Promise<Output | null> => {
    if (!image || !crop) return null;
    const { canvas, ctx } = newCanvas(outWidth, outHeight);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      image.el,
      crop.x,
      crop.y,
      crop.width,
      crop.height,
      0,
      0,
      canvas.width,
      canvas.height,
    );
    if (background !== "keep") replaceBackground(canvas, background, tolerance);

    const jpeg = await encodeToTarget(
      canvas,
      "jpeg",
      typeof maxKb === "number" && maxKb > 0 ? maxKb : undefined,
    );
    const blob = await setJpegDpi(jpeg, dpi);
    return { url: remember(blob), blob, widthPx: canvas.width, heightPx: canvas.height };
  };

  const runPhoto = async () => {
    setBusy(true);
    setError("");
    try {
      const output = await makePhoto();
      if (output) {
        setPhoto(output);
        track("tool_used", { tool: "passport-photo-maker", size: sizeId, dpi });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not build the photo.");
    } finally {
      setBusy(false);
    }
  };

  const runSheet = async () => {
    setBusy(true);
    setError("");
    try {
      const output = photo ?? (await makePhoto());
      if (!output) return;
      setPhoto(output);
      const paper = getPaperSize(paperId);
      if (!paper) return;
      const source = await blobToImage(output.blob);
      const built = buildSheet(
        source,
        { width: source.naturalWidth, height: source.naturalHeight },
        {
          paperWidthMm: paper.widthMm,
          paperHeightMm: paper.heightMm,
          cellWidthMm: widthMm,
          cellHeightMm: heightMm,
          copies: Math.min(copies, sheetFits.capacity),
          dpi,
          gapMm: 2,
          marginMm: 4,
          guides,
          landscape: false,
        },
      );
      releaseImage(source);
      const jpeg = await canvasToBlob(built.canvas, "image/jpeg", 0.94);
      const blob = await setJpegDpi(jpeg, dpi);
      setSheet({
        url: remember(blob),
        blob,
        placed: built.placed,
        capacity: built.capacity,
      });
      if (copies > built.capacity) {
        setError(
          `${paper.label} fits ${built.capacity} photos at ${widthMm} × ${heightMm} mm, so the sheet has ${built.capacity}.`,
        );
      }
      track("tool_used", { tool: "passport-photo-sheet", paper: paperId, copies: built.placed });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not build the sheet.");
    } finally {
      setBusy(false);
    }
  };

  const sheetPdf = async () => {
    if (!sheet) return;
    const pdf = await imagesToPdf([sheet.blob], "fit");
    download(pdf, `passport-photo-sheet-${paperId}.pdf`);
  };

  return (
    <div className="space-y-4">
      <Card>
        {image ? (
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-neutral-600">
              {image.el.naturalWidth} × {image.el.naturalHeight} px source
            </p>
            <SecondaryButton
              onClick={() => {
                setImage(null);
                setPhoto(null);
                setSheet(null);
              }}
            >
              Change photo
            </SecondaryButton>
          </div>
        ) : (
          <FileDrop
            accept="image/*"
            hint="A front-facing photo taken against a plain wall works best"
            onFiles={(files) => void pick(files[0])}
          />
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Photo size">
            <select
              className={inputClass}
              value={sizeId}
              onChange={(e) => {
                const next = getPhotoSize(e.target.value);
                changeShape(next?.widthMm ?? customMm.w, next?.heightMm ?? customMm.h, () =>
                  setSizeId(e.target.value),
                );
              }}
            >
              {PHOTO_SIZES.map((size) => (
                <option key={size.id} value={size.id}>
                  {size.label}
                </option>
              ))}
              <option value={CUSTOM}>Custom size in mm</option>
            </select>
          </Field>
          {!preset && (
            <>
              <Field label="Width (mm)">
                <input
                  type="number"
                  min={10}
                  max={300}
                  className={inputClass}
                  value={customMm.w}
                  onChange={(e) =>
                    changeShape(Number(e.target.value), customMm.h, () =>
                      setCustomMm((c) => ({ ...c, w: Number(e.target.value) })),
                    )
                  }
                />
              </Field>
              <Field label="Height (mm)">
                <input
                  type="number"
                  min={10}
                  max={300}
                  className={inputClass}
                  value={customMm.h}
                  onChange={(e) =>
                    changeShape(customMm.w, Number(e.target.value), () =>
                      setCustomMm((c) => ({ ...c, h: Number(e.target.value) })),
                    )
                  }
                />
              </Field>
            </>
          )}
          <Field label="Print quality">
            <select className={inputClass} value={dpi} onChange={(e) => setDpi(Number(e.target.value))}>
              <option value={200}>200 DPI</option>
              <option value={300}>300 DPI (recommended)</option>
              <option value={600}>600 DPI</option>
            </select>
          </Field>
          <Field label="Background">
            <select
              className={inputClass}
              value={background}
              onChange={(e) => setBackground(e.target.value as Background)}
            >
              {BACKGROUNDS.map((bg) => (
                <option key={bg.id} value={bg.id}>
                  {bg.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Max KB (optional)">
            <input
              type="number"
              min={5}
              max={5000}
              placeholder="e.g. 250"
              className={inputClass}
              value={maxKb}
              onChange={(e) => setMaxKb(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </Field>
        </div>

        <p className="mt-3 text-xs text-neutral-500">
          Output: {outWidth} × {outHeight} px at {dpi} DPI ({widthMm} × {heightMm} mm).
          {preset?.note ? ` ${preset.note}` : ""}
        </p>

        {background !== "keep" && (
          <label className="mt-3 block text-sm">
            <span className="font-medium text-neutral-700">Background sensitivity</span>
            <input
              type="range"
              min={10}
              max={90}
              value={tolerance}
              onChange={(e) => setTolerance(Number(e.target.value))}
              className="mt-1 w-full"
            />
            <Note>
              Raise it if patches of the old background remain, lower it if your hair or shoulders
              are being erased.
            </Note>
          </label>
        )}
      </Card>

      {image && crop && (
        <Card>
          <Cropper
            image={image.el}
            aspect={aspect}
            crop={crop}
            onChange={setCrop}
            showFaceGuide
          />
          <label className="mt-4 block text-sm">
            <span className="font-medium text-neutral-700">Zoom · {zoom.toFixed(2)}×</span>
            <input
              type="range"
              min={1}
              max={4}
              step={0.01}
              value={zoom}
              onChange={(e) => applyZoom(Number(e.target.value))}
              className="mt-1 w-full"
            />
          </label>
          <Note>
            Line the top of your head up with the top of the dashed oval and your chin with the
            bottom of it — that is roughly the {Math.round((preset?.headHeight ?? 0.75) * 100)}% head
            height this size expects.
          </Note>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <PrimaryButton disabled={busy} onClick={runPhoto}>
              {busy ? "Working…" : "Make passport photo"}
            </PrimaryButton>
            <SecondaryButton onClick={() => void reFit(image.el, widthMm, heightMm)}>
              Auto-fit face
            </SecondaryButton>
          </div>
          <div className="mt-3">
            <ErrorNote>{error}</ErrorNote>
          </div>
        </Card>
      )}

      {photo && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Your passport photo</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.url}
            alt="Cropped passport size photo"
            className="mt-3 max-h-64 rounded-lg border border-neutral-200"
          />
          <p className="mt-2 text-sm text-neutral-600">
            {photo.widthPx} × {photo.heightPx} px · {formatBytes(photo.blob.size)} · {dpi} DPI
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <PrimaryButton onClick={() => download(photo.blob, "passport-photo.jpg")}>
              Download photo
            </PrimaryButton>
          </div>

          <div className="mt-6 border-t border-neutral-200 pt-5">
            <p className="text-sm font-semibold text-neutral-900">Printable sheet</p>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              <Field label="Paper">
                <select
                  className={inputClass}
                  value={paperId}
                  onChange={(e) => setPaperId(e.target.value)}
                >
                  {PAPER_SIZES.map((paper) => (
                    <option key={paper.id} value={paper.id}>
                      {paper.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field
                label={`Copies (${paperSize?.label ?? "this paper"} fits ${sheetFits.columns} × ${sheetFits.rows} = ${sheetFits.capacity})`}
              >
                <select
                  className={inputClass}
                  value={Math.min(copies, sheetFits.capacity)}
                  onChange={(e) => setCopies(Number(e.target.value))}
                >
                  {copyChoices.map((n) => (
                    <option key={n} value={n}>
                      {n} photos
                    </option>
                  ))}
                </select>
              </Field>
              <label className="flex items-end gap-2 pb-2 text-sm text-neutral-700">
                <input
                  type="checkbox"
                  checked={guides}
                  onChange={(e) => setGuides(e.target.checked)}
                />
                Cutting guides
              </label>
            </div>
            <div className="mt-4">
              <PrimaryButton disabled={busy} onClick={runSheet}>
                {busy ? "Working…" : "Build printable sheet"}
              </PrimaryButton>
            </div>
          </div>
        </Card>
      )}

      {sheet && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">
            {sheet.placed} photos on {getPaperSize(paperId)?.label} at {dpi} DPI
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sheet.url}
            alt="Printable passport photo sheet"
            className="mt-3 max-h-96 rounded-lg border border-neutral-200"
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <PrimaryButton onClick={() => download(sheet.blob, `passport-photo-sheet-${paperId}.jpg`)}>
              Download sheet (JPG)
            </PrimaryButton>
            <SecondaryButton onClick={() => void sheetPdf()}>Download as PDF</SecondaryButton>
            <Note>
              {formatBytes(sheet.blob.size)} · this paper fits up to {sheet.capacity}
            </Note>
          </div>
          <Note>
            Print at 100% scale — do not tick &ldquo;fit to page&rdquo;, or the photos come out the
            wrong physical size.
          </Note>
        </Card>
      )}
    </div>
  );
}
