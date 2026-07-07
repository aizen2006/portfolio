"use client";

import { useState } from "react";
import { Section, SectionKicker } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { DiagramCard } from "@/components/ui/Card";
import { ArchDiagram } from "@/components/viz/ArchDiagram";
import { aiCards } from "@/data/ai";
import { cn } from "@/lib/cn";

// "Building AI beyond chatbots" — concept cards; the active one shows a mini
// animated flow demonstrating the idea.
export function AIShowcase() {
  const [active, setActive] = useState(aiCards[2].key); // Tool Calling
  const current = aiCards.find((c) => c.key === active) ?? aiCards[0];
  const nodes = current.flow.map((label, i) => ({
    id: `${current.key}-${i}`,
    label,
    kind:
      i === 0
        ? ("edge" as const)
        : i === current.flow.length - 1
          ? ("edge" as const)
          : ("ai" as const),
  }));

  return (
    <Section id="ai" label="AI Showcase" className="bg-surface-2/40">
      <Container>
        <SectionKicker index="05">AI Engineering</SectionKicker>
        <Reveal className="max-w-2xl">
          <h2 className="text-ink-900 font-newsreader text-[30px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[40px]">
            Building AI beyond chatbots.
          </h2>
          <p className="text-ink-600 mt-4 text-[17px] leading-[1.55]">
            Agents, retrieval, tool-calling and memory — the machinery behind
            products that act, not just answer. Tap a concept.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {aiCards.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              aria-pressed={c.key === active}
              data-cursor="node"
              className={cn(
                "rounded-lg border p-4 text-left transition-colors",
                c.key === active
                  ? "border-accent bg-surface"
                  : "border-line bg-surface hover:border-line-strong",
              )}
            >
              <span
                className={cn(
                  "font-mono text-[11px] tracking-[0.14em] uppercase",
                  c.key === active ? "text-accent" : "text-ink-400",
                )}
              >
                {c.title}
              </span>
              <p className="text-ink-600 mt-2 text-[13px] leading-[1.5]">
                {c.blurb}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-6">
          <DiagramCard label={`concept · ${current.title.toLowerCase()}`}>
            <div className="flex flex-col gap-4 py-2 md:flex-row md:items-center md:justify-between">
              <p className="text-ink-700 max-w-sm text-[16px] leading-[1.5]">
                {current.blurb}
              </p>
              <ArchDiagram nodes={nodes} />
            </div>
          </DiagramCard>
        </div>
      </Container>
    </Section>
  );
}
