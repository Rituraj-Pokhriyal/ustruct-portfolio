"use client";

import { useEffect, useRef } from "react";

interface BlueprintCanvasProps {
  className?: string;
  opacity?: number;
  animate?: boolean;
}

export default function BlueprintCanvas({
  className = "",
  opacity = 1,
  animate = true,
}: BlueprintCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const gridSize = 40;
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    if (!animate) {
      // Static blueprint grid
      ctx.strokeStyle = "rgba(42, 82, 152, 0.15)";
      ctx.lineWidth = 0.5;
      for (let x = 0; x <= w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      return () => window.removeEventListener("resize", resize);
    }

    // ── Animated blueprint draw ──────────────────────────
    const hLines: { y: number; progress: number; speed: number; drawn: boolean }[] = [];
    const vLines: { x: number; progress: number; speed: number; drawn: boolean }[] = [];
    let animationFrame: number;
    // Prepare horizontal lines
    for (let y = 0; y <= h; y += gridSize) {
      hLines.push({ y, progress: 0, speed: 0.04 + Math.random() * 0.02, drawn: false });
    }
    // Prepare vertical lines
    for (let x = 0; x <= w; x += gridSize) {
      vLines.push({ x, progress: 0, speed: 0.03 + Math.random() * 0.02, drawn: false });
    }

    // Structural elements to draw on top
    const structuralElements = [
      // Column grid circles
      { type: "circle", cx: w * 0.2, cy: h * 0.3, r: 6 },
      { type: "circle", cx: w * 0.5, cy: h * 0.3, r: 6 },
      { type: "circle", cx: w * 0.8, cy: h * 0.3, r: 6 },
      { type: "circle", cx: w * 0.2, cy: h * 0.7, r: 6 },
      { type: "circle", cx: w * 0.5, cy: h * 0.7, r: 6 },
      { type: "circle", cx: w * 0.8, cy: h * 0.7, r: 6 },
    ];

    let structuralProgress = 0;
    let hIndex = 0;
    let vIndex = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, w, h);

      // Draw completed lines first (thin, dim)
      ctx.lineWidth = 0.5;

      // Draw horizontal lines
      let allHDone = true;
      hLines.forEach((line, i) => {
        if (i <= hIndex) {
          line.progress = Math.min(1, line.progress + line.speed);
          if (line.progress < 1) allHDone = false;

          ctx.strokeStyle = `rgba(42, 82, 152, ${0.12 * line.progress})`;
          ctx.lineWidth = line.y % (gridSize * 5) === 0 ? 0.8 : 0.4;
          ctx.beginPath();
          ctx.moveTo(0, line.y);
          ctx.lineTo(w * line.progress, line.y);
          ctx.stroke();
        }
      });

      if (hIndex < hLines.length && hLines[hIndex]?.progress > 0.3) {
        hIndex = Math.min(hIndex + 1, hLines.length - 1);
      }

      // Draw vertical lines
      if (allHDone || hIndex > 5) {
        let allVDone = true;
        vLines.forEach((line, i) => {
          if (i <= vIndex) {
            line.progress = Math.min(1, line.progress + line.speed);
            if (line.progress < 1) allVDone = false;

            ctx.strokeStyle = `rgba(42, 82, 152, ${0.12 * line.progress})`;
            ctx.lineWidth = line.x % (gridSize * 5) === 0 ? 0.8 : 0.4;
            ctx.beginPath();
            ctx.moveTo(line.x, 0);
            ctx.lineTo(line.x, h * line.progress);
            ctx.stroke();
          }
        });

        if (vIndex < vLines.length && vLines[vIndex]?.progress > 0.3) {
          vIndex = Math.min(vIndex + 1, vLines.length - 1);
        }

        // Draw structural elements when grid is done
        if (allVDone) {
          structuralProgress = Math.min(1, structuralProgress + 0.015);

          // Column markers
          structuralElements.forEach((el) => {
            if (el.type === "circle") {
              ctx.strokeStyle = `rgba(79, 174, 255, ${0.7 * structuralProgress})`;
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(el.cx, el.cy, el.r * structuralProgress, 0, Math.PI * 2);
              ctx.stroke();

              // Cross in circle
              ctx.strokeStyle = `rgba(79, 174, 255, ${0.5 * structuralProgress})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(el.cx - el.r, el.cy);
              ctx.lineTo(el.cx + el.r, el.cy);
              ctx.moveTo(el.cx, el.cy - el.r);
              ctx.lineTo(el.cx, el.cy + el.r);
              ctx.stroke();
            }
          });

          // Beam lines between columns
          if (structuralProgress > 0.3) {
            const beamOpacity = (structuralProgress - 0.3) / 0.7;
            ctx.strokeStyle = `rgba(79, 174, 255, ${0.4 * beamOpacity})`;
            ctx.lineWidth = 3;
            ctx.setLineDash([8, 4]);
            // Horizontal beams
            ctx.beginPath();
            ctx.moveTo(w * 0.2, h * 0.3);
            ctx.lineTo(w * 0.8 * structuralProgress, h * 0.3);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(w * 0.2, h * 0.7);
            ctx.lineTo(w * 0.8 * structuralProgress, h * 0.7);
            ctx.stroke();
            // Vertical beams
            ctx.beginPath();
            ctx.moveTo(w * 0.2, h * 0.3);
            ctx.lineTo(w * 0.2, h * 0.7 * structuralProgress + h * 0.3 * (1 - structuralProgress));
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.3);
            ctx.lineTo(w * 0.5, h * 0.7 * structuralProgress + h * 0.3 * (1 - structuralProgress));
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(w * 0.8, h * 0.3);
            ctx.lineTo(w * 0.8, h * 0.7 * structuralProgress + h * 0.3 * (1 - structuralProgress));
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }

      animationFrame = requestAnimationFrame(drawFrame);
    };

    animationFrame = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, [animate]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    />
  );
}
