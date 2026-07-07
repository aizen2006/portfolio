"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * Fades + lifts its children into view on scroll. Under reduced motion the
 * content is simply present. Direct children animate with a small stagger.
 */
export function Reveal({
  className,
  as: Tag = "div",
  stagger = 0.08,
  y = 20,
  children,
}: {
  className?: string;
  as?: "div" | "ul" | "ol";
  stagger?: number;
  y?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const kids = Array.from(el.children) as HTMLElement[];
      if (prefersReducedMotion()) {
        gsap.set(kids, { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        kids,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger,
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        },
      );
      ScrollTrigger.refresh();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {children}
    </Tag>
  );
}
