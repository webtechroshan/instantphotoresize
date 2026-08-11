"use client";

import { useEffect, useRef, useState } from "react";
import { canvasToBlob, download, encodeToTarget, newCanvas } from "@/lib/tools";
import { track } from "@/lib/analytics";
import { Card, Field, Note, PrimaryButton, SecondaryButton, inputClass } from "./ToolUI";

const WIDTH = 900;
const HEIGHT = 300;

type Ink = "#101828" | "#12327a";

export function DrawSignatureTool() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<{ x: number; y: number }[][]>([]);
  const drawing = useRef(false);
  const [ink, setInk] = useState<Ink>("#101828");
  const [thickness, setThickness] = useState(4);
  const [transparent, setTransparent] = useState(true);
  const [maxKb, setMaxKb] = useState<number | "">("");
  const [empty, setEmpty] = useState(true);

  const repaint = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = ink;
    ctx.lineWidth = thickness;
    for (const stroke of strokes.current) {
      ctx.beginPath();
      stroke.forEach((point, i) => (i ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y)));
      ctx.stroke();
    }
  };

  useEffect(repaint);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - box.left) / box.width) * WIDTH,
      y: ((e.clientY - box.top) / box.height) * HEIGHT,
    };
  };

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    strokes.current.push([point(e)]);
    setEmpty(false);
    repaint();
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    strokes.current[strokes.current.length - 1].push(point(e));
    repaint();
  };

  const end = () => {
    drawing.current = false;
  };

  const undo = () => {
    strokes.current.pop();
    setEmpty(strokes.current.length === 0);
    repaint();
  };

  const clear = () => {
    strokes.current = [];
    setEmpty(true);
    repaint();
  };

  const save = async () => {
    const source = canvasRef.current;
    if (!source) return;
    const { canvas, ctx } = newCanvas(WIDTH, HEIGHT);
    if (!transparent) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(source, 0, 0);
    const blob = transparent
      ? await canvasToBlob(canvas, "image/png")
      : await encodeToTarget(canvas, "jpeg", typeof maxKb === "number" && maxKb > 0 ? maxKb : undefined);
    download(blob, transparent ? "signature.png" : "signature.jpg");
    track("tool_used", { tool: "draw-signature", transparent });
  };

  return (
    <Card>
      <p className="text-sm text-neutral-600">
        Sign with your finger on a phone, or hold the mouse button and write. Draw large — it is
        scaled down when you save, which makes the line look smoother.
      </p>
      <div className="mt-3 rounded-xl border-2 border-dashed border-neutral-300 bg-white">
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          className="h-48 w-full touch-none rounded-xl sm:h-64"
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-4">
        <Field label="Ink">
          <select className={inputClass} value={ink} onChange={(e) => setInk(e.target.value as Ink)}>
            <option value="#101828">Black</option>
            <option value="#12327a">Blue</option>
          </select>
        </Field>
        <Field label={`Pen thickness · ${thickness}`}>
          <input
            type="range"
            min={2}
            max={12}
            value={thickness}
            onChange={(e) => setThickness(Number(e.target.value))}
            className="mt-2 w-full"
          />
        </Field>
        <Field label="Background">
          <select
            className={inputClass}
            value={transparent ? "png" : "jpg"}
            onChange={(e) => setTransparent(e.target.value === "png")}
          >
            <option value="png">Transparent PNG</option>
            <option value="jpg">White JPG</option>
          </select>
        </Field>
        <Field label="Max KB (JPG only)">
          <input
            type="number"
            min={2}
            className={inputClass}
            value={maxKb}
            disabled={transparent}
            onChange={(e) => setMaxKb(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </Field>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <PrimaryButton disabled={empty} onClick={save}>
          Download signature
        </PrimaryButton>
        <SecondaryButton onClick={undo}>Undo</SecondaryButton>
        <SecondaryButton onClick={clear}>Clear</SecondaryButton>
        <Note>Canvas is {WIDTH} × {HEIGHT} px, a 3:1 shape most forms accept.</Note>
      </div>
    </Card>
  );
}
