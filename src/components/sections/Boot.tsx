"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { profile } from "@/data/profile";

// The landing: a full-screen black terminal boot that transforms into the
// warm Ember canvas, then unmounts to reveal the page. Skippable; instant
// under reduced motion.
const LINES = ["> initializing portfolio…", "> loading experience…"];

export function Boot() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setGone(true);
        return;
      }
      const tl = gsap.timeline({ onComplete: () => setGone(true) });
      tl.to("[data-line]", { autoAlpha: 1, duration: 0.01, stagger: 0.45 });
      tl.to("[data-check]", { autoAlpha: 1, x: 0, duration: 0.22, stagger: 0.11 }, ">0.15");
      tl.to("[data-boot-inner]", { autoAlpha: 0, duration: 0.4, delay: 0.5 });
      // black → warm canvas wash, then lift away
      tl.to("[data-boot-root]", { backgroundColor: "#f7f5f1", duration: 0.6, ease: "power2.inOut" }, "<");
      tl.to("[data-boot-root]", { yPercent: -100, duration: 0.7, ease: "power4.inOut" }, ">0.1");
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      data-boot-root
      className="fixed inset-0 z-[80] bg-[#0c0b0a]"
      aria-hidden
    >
      <div
        data-boot-inner
        className="mx-auto flex h-full max-w-[1100px] flex-col justify-center px-6 font-mono text-[13px] md:px-10"
      >
        <div className="space-y-1.5 text-[#cfc9bf]">
          {LINES.map((l) => (
            <p key={l} data-line className="opacity-0">
              {l}
            </p>
          ))}
        </div>
        <ul className="mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
          {profile.disciplines.map((d) => (
            <li key={d} data-check className="translate-x-2 text-[#e7e3dc] opacity-0">
              <span className="text-[#2f9e5f]">✔</span> {d}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => setGone(true)}
        className="absolute right-5 bottom-5 font-mono text-[12px] text-[#9c958a] underline underline-offset-4 hover:text-[#e7e3dc]"
      >
        skip intro →
      </button>
    </div>
  );
}
