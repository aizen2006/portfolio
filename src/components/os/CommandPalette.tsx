"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { commands, type Command } from "@/data/commands";
import { runCommand } from "@/lib/runCommand";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { PixelIcon } from "@/components/ui/PixelIcon";

// ⌘K palette: fuzzy filter, spring-animated active row, glass surface.

/** Subsequence fuzzy match. Higher = better; null = no match. */
function fuzzyScore(query: string, text: string): number | null {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  let qi = 0;
  let score = 0;
  let streak = 0;
  let last = -2;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      streak = last === ti - 1 ? streak + 1 : 1;
      score += 1 + streak * 2 + (ti === 0 || t[ti - 1] === " " ? 3 : 0);
      last = ti;
      qi++;
    }
  }
  return qi === q.length ? score - t.length * 0.05 : null;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();

  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return commands;
    return commands
      .map((c) => {
        const hay = [c.label, c.hint, c.group, ...(c.keywords ?? [])].join(" ");
        return { c, s: fuzzyScore(q, hay) };
      })
      .filter((r): r is { c: Command; s: number } => r.s !== null)
      .sort((a, b) => b.s - a.s)
      .map((r) => r.c);
  }, [query]);

  // Global toggle — state resets happen here, in the event callback.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQuery("");
        setActive(0);
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Focus + scroll lock while open (no state updates in here).
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [open]);

  const choose = (cmd: Command) => {
    setOpen(false);
    setTimeout(() => runCommand(cmd), 10);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      choose(results[active]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[14vh]"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="bg-ink-900/40 absolute inset-0 backdrop-blur-[3px]" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="pixel-border bg-surface/75 relative w-full max-w-[560px] overflow-hidden backdrop-blur-xl backdrop-saturate-150"
            initial={reduced ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 500, damping: 38 }}
            onKeyDown={onKeyDown}
          >
            <div className="border-ink-900 flex items-center gap-3 border-b-2 px-4 py-3">
              <PixelIcon name="star" size={14} color="var(--color-accent)" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Type a command…"
                className="text-ink-900 placeholder:text-ink-400 font-pixel w-full bg-transparent text-[16px] outline-none"
              />
              <span className="text-ink-500 border-ink-900 bg-surface-2 border px-1.5 py-0.5 font-mono text-[14px]">
                ESC
              </span>
            </div>
            <ul className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="text-ink-500 px-3 py-6 text-center font-mono text-[17px]">
                  &gt; no matching commands_
                </li>
              )}
              {results.map((c, i) => (
                <li key={c.id} className="relative">
                  {i === active && (
                    <motion.div
                      layoutId="palette-cursor"
                      className="bg-yellow-tint border-ink-900 absolute inset-0 border"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 550, damping: 40 }
                      }
                    />
                  )}
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => choose(c)}
                    className="relative flex w-full items-center gap-3 px-3 py-2.5 text-left"
                  >
                    <span
                      aria-hidden
                      className={
                        i === active ? "text-accent" : "text-transparent"
                      }
                    >
                      ▸
                    </span>
                    <span className="text-ink-900 font-pixel text-[15px] font-semibold">
                      {c.label}
                    </span>
                    <span className="text-ink-500 truncate font-mono text-[15px]">
                      {c.hint}
                    </span>
                    <span className="text-ink-400 ml-auto font-mono text-[13px] uppercase">
                      {c.group}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
