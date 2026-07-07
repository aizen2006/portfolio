"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

// The single Lenis instance lives at module scope. Read it via getLenis()
// inside event handlers — it is null under reduced motion or before mount.
let lenisInstance: Lenis | null = null;

/** The active Lenis instance, or null (reduced motion / not yet mounted). */
export function getLenis(): Lenis | null {
  return lenisInstance;
}

/** Smooth-scroll to a target element, falling back to native behaviour. */
export function scrollToEl(el: Element, offset = -80) {
  if (lenisInstance) lenisInstance.scrollTo(el as HTMLElement, { offset });
  else el.scrollIntoView({ behavior: "smooth" });
}

/**
 * Mounts a single Lenis instance, drives it from GSAP's ticker, and keeps
 * ScrollTrigger in sync. Skips smooth scroll entirely under reduced motion.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return; // native scroll, no smoothing

    const instance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisInstance = instance;

    instance.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      lenisInstance = null;
    };
  }, []);

  return <>{children}</>;
}
