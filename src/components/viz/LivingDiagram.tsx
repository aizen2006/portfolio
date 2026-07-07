"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

// A living system diagram drawn on canvas: Browser → API → AI → Database →
// Response, with packets flowing continuously along the path. Ember ink on a
// warm surface. `variant="hero"` draws it bold inside a card; `variant="ambient"`
// is a faint full-bleed background. Pauses off-screen and under reduced motion.

type Node = { x: number; y: number; label: string };

const NODES: Node[] = [
  { x: 0.5, y: 0.08, label: "Browser" },
  { x: 0.5, y: 0.3, label: "API" },
  { x: 0.5, y: 0.52, label: "AI" },
  { x: 0.5, y: 0.74, label: "Database" },
  { x: 0.5, y: 0.94, label: "Response" },
];

const INK = "#9c958a";
const ACCENT = "#d6432a";
const TEXT = "#3f3a34";

export function LivingDiagram({
  variant = "hero",
}: {
  variant?: "hero" | "ambient";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const ambient = variant === "ambient";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pt = (n: Node) => ({ x: n.x * width, y: n.y * height });

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const alpha = ambient ? 0.5 : 1;

      // edges
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.globalAlpha = (ambient ? 0.12 : 0.28) * alpha;
      for (let i = 0; i < NODES.length - 1; i++) {
        const a = pt(NODES[i]);
        const b = pt(NODES[i + 1]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // nodes
      for (const n of NODES) {
        const p = pt(n);
        ctx.globalAlpha = (ambient ? 0.18 : 0.5) * alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, ambient ? 3 : 5, 0, Math.PI * 2);
        ctx.stroke();
        if (!ambient) {
          ctx.globalAlpha = 0.75;
          ctx.fillStyle = TEXT;
          ctx.font = "500 12px 'JetBrains Mono', monospace";
          ctx.textBaseline = "middle";
          ctx.fillText(n.label, p.x + 16, p.y);
        }
      }

      // travelling packets
      if (!reduced) {
        const segs = NODES.length - 1;
        for (let i = 0; i < segs; i++) {
          const a = pt(NODES[i]);
          const b = pt(NODES[i + 1]);
          const phase = (t / 4200 + i / segs) % 1;
          const x = a.x + (b.x - a.x) * phase;
          const y = a.y + (b.y - a.y) * phase;
          ctx.globalAlpha = (ambient ? 0.3 : 0.9) * Math.sin(phase * Math.PI);
          ctx.fillStyle = ACCENT;
          ctx.beginPath();
          ctx.arc(x, y, ambient ? 2 : 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    let running = true;
    const loop = (t: number) => {
      if (!running) return;
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);

    if (reduced) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={
        variant === "ambient"
          ? "pointer-events-none fixed inset-0 -z-10 h-full w-full"
          : "h-full w-full"
      }
    />
  );
}
