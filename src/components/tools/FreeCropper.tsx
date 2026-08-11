"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CropRect } from "@/lib/image";

type Handle = "nw" | "ne" | "sw" | "se";
type Grip = Handle | "move";

const HANDLES: { id: Handle; className: string }[] = [
  { id: "nw", className: "-left-1.5 -top-1.5 cursor-nwse-resize" },
  { id: "ne", className: "-right-1.5 -top-1.5 cursor-nesw-resize" },
  { id: "sw", className: "-bottom-1.5 -left-1.5 cursor-nesw-resize" },
  { id: "se", className: "-right-1.5 -bottom-1.5 cursor-nwse-resize" },
];

/** Draggable, resizable crop box with an optional locked aspect ratio. */
export function FreeCropper({
  image,
  rect,
  aspect,
  onChange,
}: {
  image: HTMLImageElement;
  rect: CropRect;
  aspect: number | null;
  onChange: (rect: CropRect) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const drag = useRef<{ handle: Grip; x: number; y: number; start: CropRect } | null>(null);

  const measure = useCallback(() => {
    const el = container.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    setScale(Math.min(box.width / image.naturalWidth, 360 / image.naturalHeight));
  }, [image]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const begin = (e: React.PointerEvent<HTMLElement>) => {
    e.stopPropagation();
    const grip = (e.currentTarget.dataset.grip ?? "move") as Grip;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { handle: grip, x: e.clientX, y: e.clientY, start: rect };
  };

  const move = (e: React.PointerEvent) => {
    const state = drag.current;
    if (!state || !scale) return;
    const dx = (e.clientX - state.x) / scale;
    const dy = (e.clientY - state.y) / scale;
    const { start } = state;
    const maxW = image.naturalWidth;
    const maxH = image.naturalHeight;

    if (state.handle === "move") {
      onChange({
        ...start,
        x: Math.min(Math.max(0, start.x + dx), maxW - start.width),
        y: Math.min(Math.max(0, start.y + dy), maxH - start.height),
      });
      return;
    }

    const right = start.x + start.width;
    const bottom = start.y + start.height;
    let x = start.x;
    let y = start.y;
    let width = start.width;
    let height = start.height;

    if (state.handle === "se") {
      width = start.width + dx;
      height = aspect ? width / aspect : start.height + dy;
    } else if (state.handle === "sw") {
      width = start.width - dx;
      height = aspect ? width / aspect : start.height + dy;
      x = right - width;
    } else if (state.handle === "ne") {
      width = start.width + dx;
      height = aspect ? width / aspect : start.height - dy;
      y = bottom - height;
    } else {
      width = start.width - dx;
      height = aspect ? width / aspect : start.height - dy;
      x = right - width;
      y = bottom - height;
    }

    width = Math.max(16, Math.min(width, maxW));
    height = Math.max(16, Math.min(height, maxH));
    x = Math.min(Math.max(0, x), maxW - width);
    y = Math.min(Math.max(0, y), maxH - height);
    onChange({ x, y, width, height });
  };

  const end = () => {
    drag.current = null;
  };

  const displayW = image.naturalWidth * scale;
  const displayH = image.naturalHeight * scale;

  return (
    <div
      ref={container}
      className="relative flex h-[360px] w-full items-center justify-center overflow-hidden rounded-xl bg-neutral-900 select-none"
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div className="relative" style={{ width: displayW, height: displayH }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt="Image being cropped"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          draggable={false}
        />
        <div
          className="absolute cursor-move ring-2 ring-white"
          style={{
            left: rect.x * scale,
            top: rect.y * scale,
            width: rect.width * scale,
            height: rect.height * scale,
            boxShadow: "0 0 0 9999px rgba(0,0,0,0.45)",
          }}
          data-grip="move"
          onPointerDown={begin}
        >
          <div className="relative h-full w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.src}
              alt=""
              className="pointer-events-none absolute max-w-none"
              style={{
                left: -rect.x * scale,
                top: -rect.y * scale,
                width: displayW,
                height: displayH,
              }}
              draggable={false}
            />
          </div>
          {HANDLES.map((handle) => (
            <span
              key={handle.id}
              data-grip={handle.id}
              onPointerDown={begin}
              className={`absolute h-3.5 w-3.5 rounded-sm border border-neutral-700 bg-white ${handle.className}`}
            />
          ))}
        </div>
      </div>
      <p className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
        Drag the box to move it, the corners to resize
      </p>
    </div>
  );
}
