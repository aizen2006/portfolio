"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { commits, type Commit } from "@/data/experience";
import { useReducedMotion } from "@/lib/useReducedMotion";

function Row({ c }: { c: Commit }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return (
    <li className="border-line border-b last:border-b-0">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group flex w-full items-start justify-between gap-4 py-4 text-left"
      >
        <div>
          <div className="flex items-center gap-2">
            <span className="text-fg text-[14px] font-semibold">{c.company}</span>
            {c.status === "working" && <Badge tone="working">Working</Badge>}
          </div>
          <p className="text-fg2 mt-0.5 text-[13px]">{c.role}</p>
        </div>
        <div className="text-fg3 shrink-0 text-right font-mono text-[11px] leading-relaxed">
          <p>{c.period}</p>
          <p>{c.type}</p>
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="space-y-1.5 pb-4">
              {c.changes.map((ch) => (
                <li key={ch} className="text-fg2 flex gap-2 text-[13px] leading-relaxed">
                  <span className="text-fg3 mt-0.5" aria-hidden>
                    •
                  </span>
                  {ch}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/** Compact ramx-style experience rows; click a row for the details. */
export function ExperienceList() {
  return (
    <ul>
      {commits.map((c) => (
        <Row key={c.hash} c={c} />
      ))}
    </ul>
  );
}
