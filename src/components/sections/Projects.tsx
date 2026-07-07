"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Section, SectionKicker } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { TagRow } from "@/components/ui/Tag";
import { ArchDiagram } from "@/components/viz/ArchDiagram";
import { projects, type Project } from "@/data/projects";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/cn";

function TrafficLights() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden>
      {["bg-[#e0655f]", "bg-[#e2b04b]", "bg-[#5fae6b]"].map((c) => (
        <span key={c} className={cn("h-2.5 w-2.5 rounded-full", c)} />
      ))}
    </span>
  );
}

function statusBadge(status: Project["status"]) {
  if (status === "open-source")
    return <Badge tone="working">Open source</Badge>;
  if (status === "working") return <Badge tone="working">Working</Badge>;
  return <Badge tone="live">Live</Badge>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-ink-400 mb-1.5 font-mono text-[10px] tracking-[0.14em] uppercase">
        {label}
      </p>
      {children}
    </div>
  );
}

function ProjectWindow({
  project,
  open,
  onToggle,
}: {
  project: Project;
  open: boolean;
  onToggle: () => void;
}) {
  const reduced = useReducedMotion();
  return (
    <div className="bg-surface border-line overflow-hidden rounded-lg border">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="border-line bg-surface-2/60 flex w-full items-center gap-4 border-b px-4 py-3 text-left"
      >
        <TrafficLights />
        <span className="text-ink-400 font-mono text-[12px]">
          {project.slug}.app
        </span>
        <span className="text-ink-900 ml-auto text-[16px] font-semibold">
          {project.name}
        </span>
        {statusBadge(project.status)}
        <span
          aria-hidden
          className={cn("text-faint ml-1 transition-transform", open && "rotate-45")}
        >
          +
        </span>
      </button>

      {!open && (
        <p className="text-ink-600 px-4 py-4 text-[15px] leading-[1.55]">
          {project.tagline}
        </p>
      )}

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 p-5 md:grid-cols-5 md:p-6">
              <div className="space-y-6 md:col-span-3">
                <Field label="Problem">
                  <p className="text-ink-600 text-[16px] leading-[1.6]">
                    {project.problem}
                  </p>
                </Field>
                <Field label="Solution">
                  <p className="text-ink-700 text-[16px] leading-[1.6]">
                    {project.solution}
                  </p>
                </Field>
                <Field label="Architecture">
                  <ArchDiagram nodes={project.arch} />
                </Field>
                <Field label="Challenges">
                  <ul className="space-y-2">
                    {project.challenges.map((c) => (
                      <li
                        key={c}
                        className="text-ink-600 flex gap-2 text-[15px] leading-[1.55]"
                      >
                        <span className="text-accent mt-0.5" aria-hidden>
                          ▸
                        </span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </Field>
              </div>

              <div className="space-y-6 md:col-span-2">
                <Field label="Results">
                  <ul className="space-y-2">
                    {project.results.map((r) => (
                      <li
                        key={r}
                        className="text-ink-700 flex gap-2 text-[15px] leading-[1.5]"
                      >
                        <span className="text-live mt-0.5" aria-hidden>
                          ✔
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </Field>
                <Field label="Role">
                  <p className="text-ink-600 text-[15px]">{project.role}</p>
                </Field>
                <Field label="Stack">
                  <TagRow items={project.stack} />
                </Field>
                <div className="flex flex-wrap gap-3 pt-1">
                  {project.links.map((l, i) => (
                    <Button
                      key={l.label}
                      href={l.href}
                      variant={i === 0 ? "primary" : "soft"}
                      arrow={i === 0}
                      external
                    >
                      {l.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(projects[0].slug);

  return (
    <Section id="projects" label="Projects">
      <Container>
        <SectionKicker index="03">Selected Work</SectionKicker>
        <Reveal className="max-w-2xl">
          <h2 className="text-ink-900 font-newsreader text-[30px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[40px]">
            Each project opens like an application.
          </h2>
          <p className="text-ink-600 mt-4 text-[17px] leading-[1.55]">
            Open a window for the problem, the architecture, and what it shipped.
          </p>
        </Reveal>

        <Reveal className="mt-10 space-y-4" y={28} stagger={0.1}>
          {projects.map((p) => (
            <div key={p.slug}>
              <ProjectWindow
                project={p}
                open={openSlug === p.slug}
                onToggle={() =>
                  setOpenSlug((cur) => (cur === p.slug ? null : p.slug))
                }
              />
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
