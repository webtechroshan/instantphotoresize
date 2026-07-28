"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { clampCrop, type CropRect } from "@/lib/image";

interface CropperProps {
  image: HTMLImageElement;
  aspect: number;
  crop: CropRect;
  onChange: (crop: CropRect) => void;
  showFaceGuide: boolean;
}

export function Cropper({ image, aspect, crop, onChange, showFaceGuide }: CropperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const dragRef = useRef<{ pointerX: number; pointerY: number; cropX: number; cropY: number } | null>(null);

  const measure = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setScale(Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight));
  }, [image]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    dragRef.current = { pointerX: e.clientX, pointerY: e.clientY, cropX: crop.x, cropY: crop.y };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    if (!drag || !scale) return;
    const dx = (e.clientX - drag.pointerX) / scale;
    const dy = (e.clientY - drag.pointerY) / scale;
    onChange(
      clampCrop(
        { ...crop, x: drag.cropX - dx, y: drag.cropY - dy },
        image.naturalWidth,
        image.naturalHeight,
        aspect,
      ),
    );
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const displayW = image.naturalWidth * scale;
  const displayH = image.naturalHeight * scale;

  return (
    <div
      ref={containerRef}
      className="relative flex h-[360px] w-full items-center justify-center overflow-hidden rounded-xl bg-neutral-900 select-none"
    >
      <div className="relative" style={{ width: displayW, height: displayH }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt="Uploaded document preview"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          draggable={false}
        />
        <div
          className="absolute cursor-move overflow-hidden ring-2 ring-white"
          style={{
            left: crop.x * scale,
            top: crop.y * scale,
            width: crop.width * scale,
            height: crop.height * scale,
            boxShadow: "0 0 0 9999px rgba(0,0,0,0.45)",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt=""
            className="pointer-events-none absolute max-w-none"
            style={{
              left: -crop.x * scale,
              top: -crop.y * scale,
              width: displayW,
              height: displayH,
            }}
            draggable={false}
          />
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-x-0 top-1/3 border-t border-white/40" />
            <div className="absolute inset-x-0 top-2/3 border-t border-white/40" />
            <div className="absolute inset-y-0 left-1/3 border-l border-white/40" />
            <div className="absolute inset-y-0 left-2/3 border-l border-white/40" />
            {showFaceGuide && (
              <div className="absolute left-1/2 top-[8%] h-[64%] w-[52%] -translate-x-1/2 rounded-[50%] border-2 border-dashed border-emerald-300/80" />
            )}
          </div>
        </div>
      </div>
      <p className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
        Drag to reposition · use the zoom slider below
      </p>
    </div>
  );
}
