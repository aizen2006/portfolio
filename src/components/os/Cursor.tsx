"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

// Custom cursor: a coral ring that follows the pointer and restyles on hover —
// stretch on buttons, node-dot on architecture, zoom on images. Disabled on
// touch devices and under reduced motion.
type Mode = "default" | "button" | "node" | "zoom";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer || prefersReducedMotion()) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.dataset.customCursor = "on";

    const xTo = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3" });
    const dxTo = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3" });
    const dyTo = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3" });

    let mode: Mode = "default";
    const setMode = (next: Mode) => {
      if (next === mode) return;
      mode = next;
      const scale = next === "button" ? 1.9 : next === "zoom" ? 2.4 : next === "node" ? 0.6 : 1;
      gsap.to(ring, {
        scale,
        borderColor:
          next === "default" ? "var(--color-ink-400)" : "var(--color-accent)",
        backgroundColor:
          next === "node" ? "var(--color-accent)" : "transparent",
        duration: 0.25,
        ease: "power2.out",
      });
    };

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      dxTo(e.clientX);
      dyTo(e.clientY);
      const target = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor]");
      const attr = target?.dataset.cursor as Mode | undefined;
      const interactive = (e.target as HTMLElement)?.closest("a,button");
      setMode(attr ?? (interactive ? "button" : "default"));
    };

    const onLeave = () => gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2 });
    const onEnter = () => gsap.to([dot, ring], { autoAlpha: 1, duration: 0.2 });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      delete document.body.dataset.customCursor;
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={ringRef}
        className="border-ink-400 absolute top-0 left-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
      <div
        ref={dotRef}
        className="bg-accent absolute top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
      />
    </div>
  );
}
