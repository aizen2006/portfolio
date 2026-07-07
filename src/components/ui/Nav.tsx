"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToEl } from "@/lib/lenis";
import { cn } from "@/lib/cn";

const LINKS = [
  { label: "Home", target: "#top", section: "top" },
  { label: "About", target: "#about", section: "about" },
  { label: "Work", target: "#projects", section: "projects" },
  { label: "AI", target: "#ai", section: "ai" },
  { label: "Experience", target: "#experience", section: "experience" },
  { label: "Writing", target: "#writing", section: "writing" },
];

// Ember segmented nav pill. Hides on scroll-down, reveals on scroll-up;
// active-section indicator tracks the viewport.
export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("top");
  const [isMac, setIsMac] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/i.test(navigator.userAgent));
  }, []);

  // Scroll-direction hide/show.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY.current && y > 120) setHidden(true);
      else setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active-section tracking.
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section], #top"),
    );
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = (e.target as HTMLElement).id || "top";
            setActive(id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const go = (target: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector(target);
    if (el) scrollToEl(el);
  };

  const openPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", metaKey: isMac, ctrlKey: !isMac }),
    );
  };

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed inset-x-0 top-5 z-50 flex justify-center px-4 transition-transform duration-300",
        hidden && "-translate-y-[160%]",
      )}
    >
      <div className="border-line-strong bg-surface/70 flex items-center gap-1 rounded-pill border p-[5px] shadow-[0_2px_10px_rgba(26,23,20,0.06)] backdrop-blur-xl">
        {LINKS.map((l) => {
          const on = active === l.section;
          return (
            <a
              key={l.target}
              href={l.target}
              onClick={go(l.target)}
              aria-current={on ? "true" : undefined}
              data-cursor="button"
              className={cn(
                "rounded-pill px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                on ? "bg-ink-900 text-white" : "text-ink-600 hover:text-ink-900",
              )}
            >
              {l.label}
            </a>
          );
        })}
        <button
          onClick={openPalette}
          aria-label="Open command palette"
          data-cursor="button"
          className="text-ink-400 border-line-strong ml-1 hidden items-center gap-1 rounded-md border px-2 py-1.5 font-mono text-[12px] sm:flex"
        >
          <span>{isMac ? "⌘" : "Ctrl"}</span>
          <span className="bg-surface-2 rounded px-1.5 py-0.5">K</span>
        </button>
        <a
          href="#contact"
          onClick={go("#contact")}
          data-cursor="button"
          className="bg-accent hover:bg-accent-hover ml-1 rounded-pill px-4 py-1.5 text-[13px] font-semibold text-white transition-colors"
        >
          Get in touch
        </a>
      </div>
    </nav>
  );
}
