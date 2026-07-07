"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Section, SectionKicker } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { metrics } from "@/data/metrics";

// Animated engineering counters — count up once on scroll into view.
export function Metrics() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const values = Array.from(el.querySelectorAll<HTMLElement>("[data-count]"));

      const render = (node: HTMLElement, n: number) => {
        const decimals = Number(node.dataset.decimals || 0);
        node.textContent =
          (node.dataset.prefix || "") +
          n.toFixed(decimals) +
          (node.dataset.suffix || "");
      };

      if (prefersReducedMotion()) {
        values.forEach((n) => render(n, Number(n.dataset.count)));
        return;
      }

      values.forEach((node) => {
        const target = Number(node.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
          onUpdate: () => render(node, obj.v),
        });
      });
      ScrollTrigger.refresh();
    },
    { scope: ref },
  );

  return (
    <Section id="metrics" label="Metrics">
      <Container>
        <SectionKicker index="07">By the numbers</SectionKicker>
        <div
          ref={ref}
          className="border-line bg-surface grid grid-cols-2 gap-8 rounded-lg border p-8 md:grid-cols-4 md:gap-10 md:p-10"
        >
          {metrics.map((m) => (
            <div key={m.key}>
              <div
                data-count={m.value}
                data-prefix={m.prefix ?? ""}
                data-suffix={m.suffix ?? ""}
                data-decimals={m.decimals ?? 0}
                className="text-ink-900 font-newsreader text-[40px] leading-none font-medium tracking-[-0.01em] md:text-[52px]"
              >
                {(m.prefix ?? "") + "0" + (m.suffix ?? "")}
              </div>
              <div className="text-ink-400 mt-3 font-mono text-[10px] tracking-[0.14em] uppercase">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
