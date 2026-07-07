"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import type { ArchNode } from "@/data/projects";
import { cn } from "@/lib/cn";

// Animated architecture flow. A coral highlight travels node → node to read as
// a request moving through the system. Static under reduced motion.
const KIND_DOT: Record<NonNullable<ArchNode["kind"]>, string> = {
  edge: "bg-ink-400",
  core: "bg-ink-900",
  data: "bg-ink-600",
  ai: "bg-accent",
};

export function ArchDiagram({ nodes }: { nodes: ArchNode[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const glows = Array.from(el.querySelectorAll<HTMLElement>("[data-glow]"));
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.7,
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
      glows.forEach((g) => {
        tl.to(g, { autoAlpha: 1, duration: 0.2, ease: "power1.out" }).to(
          g,
          { autoAlpha: 0, duration: 0.3, ease: "power1.in" },
          ">0.12",
        );
      });
      ScrollTrigger.refresh();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="flex flex-wrap items-center gap-x-1 gap-y-3"
      role="img"
      aria-label={"Request flow: " + nodes.map((n) => n.label).join(" to ")}
    >
      {nodes.map((n, i) => (
        <div key={n.id} className="flex items-center gap-1">
          <span
            className="border-line bg-surface relative inline-flex items-center gap-2 rounded-md border px-3 py-2"
            data-cursor="node"
          >
            <span
              aria-hidden
              className={cn("h-1.5 w-1.5 rounded-full", KIND_DOT[n.kind ?? "core"])}
            />
            <span className="text-ink-700 font-mono text-[12px]">{n.label}</span>
            <span
              data-glow
              aria-hidden
              className="border-accent pointer-events-none absolute inset-0 rounded-md border opacity-0"
            />
          </span>
          {i < nodes.length - 1 && (
            <span aria-hidden className="text-faint px-0.5 font-mono text-[12px]">
              →
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
