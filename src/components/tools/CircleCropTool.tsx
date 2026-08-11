"use client";

import { useEffect, useRef, useState } from "react";
import { Cropper } from "@/components/Cropper";
import { centreCrop, type CropRect } from "@/lib/image";
import { blobToImage, canvasToBlob, download, formatBytes, newCanvas } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, ErrorNote, Field, FileDrop, Note, PrimaryButton, inputClass } from "./ToolUI";

type Shape = "circle" | "rounded";

const SIZES = [200, 400, 512, 800, 1000];

export function CircleCropTool() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [crop, setCrop] = useState<CropRect | null>(null);
  const [shape, setShape] = useState<Shape>("circle");
  const [size, setSize] = useState(512);
  const [radius, setRadius] = useState(24);
  const [border, setBorder] = useState(0);
  const [borderColour, setBorderColour] = useState("#2563eb");
  const [result, setResult] = useState<{ url: string; blob: Blob } | null>(null);
  const [error, setError] = useState("");
  const urlRef = useRef<string | null>(null);

  useEffect(() => () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
  }, []);

  const pick = async (file: File) => {
    setError("");
    setResult(null);
    try {
      const img = await blobToImage(file);
      setImage(img);
      setCrop(centreCrop(img.naturalWidth, img.naturalHeight, 1));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this image.");
    }
  };

  const run = async () => {
    if (!image || !crop) return;
    setError("");
    try {
      const { canvas, ctx } = newCanvas(size, size);
      ctx.save();
      ctx.beginPath();
      if (shape === "circle") {
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      } else {
        const r = (radius / 100) * (size / 2);
        ctx.moveTo(r, 0);
        ctx.arcTo(size, 0, size, size, r);
        ctx.arcTo(size, size, 0, size, r);
        ctx.arcTo(0, size, 0, 0, r);
        ctx.arcTo(0, 0, size, 0, r);
      }
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, size, size);
      ctx.restore();

      if (border > 0) {
        ctx.lineWidth = (border / 100) * size;
        ctx.strokeStyle = borderColour;
        ctx.beginPath();
        if (shape === "circle") {
          ctx.arc(size / 2, size / 2, size / 2 - ctx.lineWidth / 2, 0, Math.PI * 2);
        } else {
          const inset = ctx.lineWidth / 2;
          const r = (radius / 100) * (size / 2);
          ctx.moveTo(r, inset);
          ctx.arcTo(size - inset, inset, size - inset, size - inset, r);
          ctx.arcTo(size - inset, size - inset, inset, size - inset, r);
          ctx.arcTo(inset, size - inset, inset, inset, r);
          ctx.arcTo(inset, inset, size - inset, inset, r);
        }
        ctx.closePath();
        ctx.stroke();
      }

      const blob = await canvasToBlob(canvas, "image/png");
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setResult({ url, blob });
      track("tool_used", { tool: "circle-crop", shape, size });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not crop this image.");
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        {image && crop ? (
          <>
            <Cropper
              image={image}
              aspect={1}
              crop={crop}
              onChange={setCrop}
              showFaceGuide={false}
            />
            <div className="mt-4 grid gap-4 sm:grid-cols-4">
              <Field label="Shape">
                <select
                  className={inputClass}
                  value={shape}
                  onChange={(e) => setShape(e.target.value as Shape)}
                >
                  <option value="circle">Circle</option>
                  <option value="rounded">Rounded square</option>
                </select>
              </Field>
              <Field label="Output size (px)">
                <select
                  className={inputClass}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                >
                  {SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s} × {s}
                    </option>
                  ))}
                </select>
              </Field>
              {shape === "rounded" && (
                <Field label={`Corner radius · ${radius}%`}>
                  <input
                    type="range"
                    min={4}
                    max={50}
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="mt-2 w-full"
                  />
                </Field>
              )}
              <Field label={`Border · ${border}%`}>
                <input
                  type="range"
                  min={0}
                  max={12}
                  value={border}
                  onChange={(e) => setBorder(Number(e.target.value))}
                  className="mt-2 w-full"
                />
              </Field>
              {border > 0 && (
                <Field label="Border colour">
                  <select
                    className={inputClass}
                    value={borderColour}
                    onChange={(e) => setBorderColour(e.target.value)}
                  >
                    <option value="#2563eb">Blue</option>
                    <option value="#ffffff">White</option>
                    <option value="#111827">Black</option>
                    <option value="#16a34a">Green</option>
                  </select>
                </Field>
              )}
            </div>
            <div className="mt-4">
              <PrimaryButton onClick={run}>Make round photo</PrimaryButton>
            </div>
          </>
        ) : (
          <FileDrop
            accept="image/*"
            hint="For WhatsApp, LinkedIn, Google or a website profile picture"
            onFiles={(files) => void pick(files[0])}
          />
        )}
        <div className="mt-3">
          <ErrorNote>{error}</ErrorNote>
        </div>
        <Note>
          The corners are transparent, so save as PNG — a JPG would fill them with white or black.
        </Note>
      </Card>

      {result && (
        <Card>
          <p className="text-sm font-semibold text-neutral-900">Result</p>
          <div
            className="mt-3 inline-block rounded-lg p-3"
            style={{
              backgroundImage:
                "linear-gradient(45deg,#eee 25%,transparent 25%),linear-gradient(-45deg,#eee 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#eee 75%),linear-gradient(-45deg,transparent 75%,#eee 75%)",
              backgroundSize: "16px 16px",
              backgroundPosition: "0 0,0 8px,8px -8px,-8px 0",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={result.url} alt="Round profile photo" className="max-h-64" />
          </div>
          <p className="mt-2 text-sm text-neutral-600">
            {size} × {size} px PNG · {formatBytes(result.blob.size)}
          </p>
          <div className="mt-3">
            <PrimaryButton onClick={() => download(result.blob, "profile-photo.png")}>
              Download PNG
            </PrimaryButton>
          </div>
        </Card>
      )}
    </div>
  );
}
