"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, stack, type StackItem } from "@/data/stack";
import { playBlip } from "@/lib/hoverSound";
import { cn } from "@/lib/cn";

function Chip({ item, step }: { item: StackItem; step: number }) {
  const Icon = item.icon;
  return (
    <li
      className="tech-chip border-line bg-bg hover:border-fg2 hover:shadow-sm flex items-center gap-2 rounded-full border px-3 py-1.5 transition-all"
      onMouseEnter={() => playBlip(step)}
    >
      <Icon className="shrink-0" size={14} aria-hidden style={{ color: item.color }} />
      <span className="text-fg text-[13px] font-medium">{item.name}</span>
    </li>
  );
}

/**
 * Tech stack — soft pill chips with real, always-colored brand icons, plus a
 * tiny synth blip per hover. Filterable by category.
 */
export function TechStack() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");

  const shown = useMemo(
    () => (active === "All" ? stack : stack.filter((s) => s.category === active)),
    [active],
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-fg3 font-mono text-[11px] italic">(hover to play)</p>
        <ul className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <button
                onClick={() => setActive(c)}
                aria-pressed={active === c}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors",
                  active === c
                    ? "border-fg bg-fg text-bg"
                    : "border-line text-fg2 hover:text-fg hover:bg-wash",
                )}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ul className="flex flex-wrap gap-3">
        {shown.map((item) => (
          <Chip key={item.name} item={item} step={stack.indexOf(item)} />
        ))}
      </ul>
    </div>
  );
}
