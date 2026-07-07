"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { commands, type Command } from "@/data/commands";
import { runCommand } from "@/lib/runCommand";
import { useReducedMotion } from "@/lib/useReducedMotion";

// ⌘K / Ctrl-K command palette. Keyboard-navigable, focus-trapped, Esc to close.
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      [c.label, c.hint, c.group, ...(c.keywords ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  // Global open shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Open lifecycle: reset, focus, lock scroll.
  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const choose = (cmd: Command) => {
    setOpen(false);
    // let the modal close before scrolling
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
          <div className="absolute inset-0 bg-[color:var(--color-ink-900)]/30 backdrop-blur-sm" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="bg-surface border-line relative w-full max-w-[560px] overflow-hidden rounded-lg border shadow-[0_20px_60px_rgba(26,23,20,0.18)]"
            initial={reduced ? false : { opacity: 0, y: -8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={onKeyDown}
          >
            <div className="border-line flex items-center gap-3 border-b px-4 py-3.5">
              <span className="text-ink-400 text-[14px]">⌕</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands…"
                className="text-ink-900 placeholder:text-ink-400 w-full bg-transparent text-[15px] outline-none"
              />
              <span className="text-ink-400 border-line-strong rounded-md border px-1.5 py-0.5 font-mono text-[11px]">
                esc
              </span>
            </div>
            <ul className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="text-ink-400 px-3 py-6 text-center text-[14px]">
                  No matching commands.
                </li>
              )}
              {results.map((c, i) => (
                <li key={c.id}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => choose(c)}
                    className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left ${
                      i === active ? "bg-surface-2" : "bg-transparent"
                    }`}
                  >
                    <span className="text-ink-900 text-[14px] font-medium">
                      {c.label}
                    </span>
                    <span className="text-ink-400 truncate text-[13px]">
                      {c.hint}
                    </span>
                    <span className="text-ink-400 ml-auto font-mono text-[10px] tracking-[0.14em] uppercase">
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
