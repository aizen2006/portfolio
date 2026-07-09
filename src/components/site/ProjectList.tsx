"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { TagRow } from "@/components/ui/Tag";
import { projects, type Project } from "@/data/projects";
import { useReducedMotion } from "@/lib/useReducedMotion";

function statusBadge(status: Project["status"]) {
  if (status === "open-source") return <Badge tone="working">Open source</Badge>;
  if (status === "working") return <Badge tone="working">Working</Badge>;
  return <Badge tone="live">Live</Badge>;
}

function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return (
    <div className="border-line rounded-lg border p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-fg text-[14px] font-semibold">{p.name}</span>
        {statusBadge(p.status)}
      </div>
      <p className="text-fg2 mt-1.5 text-[13px] leading-relaxed">{p.tagline}</p>
      <div className="mt-3">
        <TagRow items={p.stack} />
      </div>
      <div className="mt-3 flex items-center gap-4">
        {p.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg hover:text-coral text-[12px] font-medium transition-colors"
          >
            ↗ {l.label}
          </a>
        ))}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="text-fg3 hover:text-fg ml-auto text-[12px] transition-colors"
        >
          {open ? "Hide details" : "Details"}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <dl className="border-line mt-3 space-y-3 border-t pt-3 text-[13px] leading-relaxed">
              <div>
                <dt className="text-fg3 font-mono text-[11px] tracking-wider uppercase">Problem</dt>
                <dd className="text-fg2 mt-0.5">{p.problem}</dd>
              </div>
              <div>
                <dt className="text-fg3 font-mono text-[11px] tracking-wider uppercase">Solution</dt>
                <dd className="text-fg2 mt-0.5">{p.solution}</dd>
              </div>
              <div>
                <dt className="text-fg3 font-mono text-[11px] tracking-wider uppercase">Results</dt>
                <dd className="mt-0.5">
                  <ul className="space-y-1">
                    {p.results.map((r) => (
                      <li key={r} className="text-fg2 flex gap-2">
                        <span className="text-green" aria-hidden>
                          ✓
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Compact stacked project cards with a quiet details expander. */
export function ProjectList() {
  return (
    <div className="space-y-3">
      {projects.map((p) => (
        <ProjectCard key={p.slug} p={p} />
      ))}
    </div>
  );
}
