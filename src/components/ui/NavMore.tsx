"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/cn";

const MORE_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
];

/** "More ▾" toggle — expands the secondary links + quick socials inline,
 * right in the navbar, instead of a floating dropdown panel. */
export function NavMore() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  // Route change closes the panel — adjust state during render (the
  // React-sanctioned way to react to a changed prop) rather than in an
  // effect, so it takes effect before the stale menu ever paints. Refs can't
  // be mutated during render, so the previous value is tracked in state.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const quickSocials = profile.socials.filter((s) => s.label !== "Resume");

  return (
    <div ref={ref} className="flex items-center">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors",
          open ? "bg-wash text-fg" : "text-fg2 hover:text-fg hover:bg-wash/60",
        )}
      >
        More
        <span
          aria-hidden
          className={cn("text-[9px] transition-transform", open && "rotate-180")}
        >
          ▾
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduced ? false : { width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            exit={reduced ? undefined : { width: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center overflow-hidden"
          >
            <div className="flex items-center gap-0.5 pl-0.5">
              {MORE_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-fg2 hover:text-fg hover:bg-wash/60 rounded-md px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors"
                >
                  {l.label}
                </Link>
              ))}
              <div className="bg-line mx-1 h-4 w-px shrink-0" />
              {quickSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg3 hover:text-fg hover:bg-wash/60 rounded-md px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
