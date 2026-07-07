"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Section, SectionKicker } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { TagRow } from "@/components/ui/Tag";
import { commits } from "@/data/experience";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Experience as a git log. The rail draws on scroll; each commit unfolds.
export function Experience() {
  const [open, setOpen] = useState<string | null>(commits[0].hash);
  const railRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = railRef.current;
      if (!el || prefersReducedMotion()) return;
      const line = el.querySelector<HTMLElement>("[data-git-line]");
      if (!line) return;
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            end: "bottom 75%",
            scrub: true,
          },
        },
      );
      ScrollTrigger.refresh();
    },
    { scope: railRef },
  );

  return (
    <Section id="experience" label="Experience">
      <Container>
        <SectionKicker index="06">Experience</SectionKicker>
        <Reveal className="max-w-2xl">
          <h2 className="text-ink-900 font-newsreader text-[30px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[40px]">
            A history you can read like a commit log.
          </h2>
        </Reveal>

        <div ref={railRef} className="relative mt-10 pl-8">
          <div
            aria-hidden
            className="bg-line absolute top-2 bottom-2 left-[7px] w-px origin-top"
            data-git-line
          />
          <ol className="space-y-3">
            {commits.map((c) => {
              const isOpen = open === c.hash;
              return (
                <li key={c.hash} className="relative">
                  <span
                    aria-hidden
                    className="bg-accent border-bg absolute top-[18px] -left-[27px] h-3.5 w-3.5 rounded-full border-2"
                  />
                  <button
                    onClick={() => setOpen(isOpen ? null : c.hash)}
                    aria-expanded={isOpen}
                    className="border-line bg-surface hover:border-line-strong w-full rounded-lg border px-4 py-4 text-left transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="text-accent font-mono text-[12px]">
                        {c.hash}
                      </span>
                      <span className="text-ink-900 text-[17px] font-semibold">
                        {c.company}
                      </span>
                      {c.status === "shipped" && <Badge tone="live">Shipped</Badge>}
                      <span className="text-ink-400 ml-auto font-mono text-[12px]">
                        {c.period}
                      </span>
                    </div>
                    <p className="text-ink-600 mt-1 text-[15px]">
                      {c.role} · {c.type} — {c.summary}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 space-y-1.5">
                            {c.changes.map((ch) => (
                              <li
                                key={ch}
                                className="text-ink-600 flex gap-2 font-mono text-[13px] leading-[1.5]"
                              >
                                <span className="text-live" aria-hidden>
                                  +
                                </span>
                                {ch}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4">
                            <TagRow items={c.tech} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
