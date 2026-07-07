"use client";

import { useState } from "react";
import { Section, SectionKicker } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { DiagramCard } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { pipeline } from "@/data/capabilities";
import { cn } from "@/lib/cn";

// The engineering pipeline as selectable nodes; each expands into its stack.
export function Capabilities() {
  const [active, setActive] = useState(pipeline[4].key); // default: AI
  const current = pipeline.find((s) => s.key === active) ?? pipeline[0];

  return (
    <Section id="capabilities" label="Capabilities">
      <Container>
        <SectionKicker index="02">Capabilities</SectionKicker>
        <Reveal className="max-w-2xl">
          <h2 className="text-ink-900 font-newsreader text-[30px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[40px]">
            One pipeline, from idea to deployment.
          </h2>
          <p className="text-ink-600 mt-4 text-[17px] leading-[1.55]">
            Pick a stage to see what runs inside it — no progress bars, just the
            real stack.
          </p>
        </Reveal>

        <div className="mt-10">
          <DiagramCard label="~/pipeline · idea → deployment">
            <ol className="flex flex-wrap items-stretch gap-2 sm:flex-nowrap">
              {pipeline.map((stage, i) => {
                const isActive = stage.key === active;
                return (
                  <li key={stage.key} className="flex flex-1 items-center">
                    <button
                      onClick={() => setActive(stage.key)}
                      aria-pressed={isActive}
                      data-cursor="node"
                      className={cn(
                        "w-full rounded-md border px-3 py-3 text-left transition-colors",
                        isActive
                          ? "border-accent bg-accent-tint"
                          : "border-line hover:border-line-strong bg-surface",
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[11px]",
                          isActive ? "text-accent" : "text-ink-400",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-ink-900 mt-1 block text-[15px] font-medium">
                        {stage.label}
                      </span>
                    </button>
                    {i < pipeline.length - 1 && (
                      <span aria-hidden className="text-faint mx-1 hidden shrink-0 sm:block">
                        →
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="border-line mt-6 border-t pt-6">
              <p className="text-ink-600 max-w-2xl text-[17px] leading-[1.55]">
                {current.blurb}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {current.tools.map((tool) => (
                  <li key={tool}>
                    <Tag>{tool}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </DiagramCard>
        </div>
      </Container>
    </Section>
  );
}
