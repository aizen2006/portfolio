"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { CharacterController } from "./CharacterController";
import { pickCharacter } from "./CharacterRegistry";

/**
 * The cursor companion: one random oneko-style pet per page load, living on
 * a fixed full-viewport canvas above the content. All animation runs through
 * refs/classes — this component never re-renders.
 */
export function PixelFollower() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // desktop pointers only — a follower makes no sense on touch
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let controller: CharacterController | null = null;
    const def = pickCharacter();
    const img = new Image();
    img.src = def.src;
    img.onload = () => {
      // Recolored variants (kuroneko) run the sheet through a canvas filter
      // once at load; browsers without ctx.filter just get the base sheet.
      let sheet: HTMLImageElement | HTMLCanvasElement = img;
      if (def.recolor) {
        const off = document.createElement("canvas");
        off.width = img.naturalWidth;
        off.height = img.naturalHeight;
        const octx = off.getContext("2d");
        if (octx && typeof octx.filter === "string") {
          octx.filter = def.recolor;
          octx.drawImage(img, 0, 0);
          sheet = off;
        }
      }
      controller = new CharacterController(canvas, sheet, def);
      if (prefersReducedMotion()) controller.drawStatic();
      else controller.start();
    };
    img.onerror = () => {
      /* sheet missing — silently skip */
    };

    return () => controller?.stop();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[99] h-full w-full"
    />
  );
}
