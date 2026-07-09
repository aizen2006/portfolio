"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "@/lib/useReducedMotion";

// 404: a terminal window types a failed `cd`, prints the 404 status, and
// leaves a blinking caret at the prompt.
const CMD = "cd ./this-page";
const OUTPUT = [
  "sh: cd: ./this-page: No such file or directory",
  "status: 404 NOT FOUND",
];

export default function NotFound() {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const [shownLines, setShownLines] = useState(0);

  useEffect(() => {
    // One async ticker drives both the typed command and the output lines;
    // reduced motion just runs it at ~instant speed.
    let chars = 0;
    let lines = 0;
    let pause = 0;
    const timer = setInterval(
      () => {
        if (chars < CMD.length) {
          chars += 1;
          setTyped(chars);
        } else if (pause < 6 && !reduced) {
          pause += 1; // beat between command and output
        } else if (lines < OUTPUT.length) {
          pause = 0;
          lines += 1;
          setShownLines(lines);
        } else {
          clearInterval(timer);
        }
      },
      reduced ? 1 : 70,
    );
    return () => clearInterval(timer);
  }, [reduced]);

  const doneTyping = typed >= CMD.length;
  const allShown = shownLines >= OUTPUT.length;

  return (
    <main className="bg-bg flex min-h-svh items-center justify-center px-5">
      <div className="w-full max-w-[620px]">
        <div className="pixel-border overflow-hidden bg-[#0c1410]">
          {/* title bar */}
          <div className="border-ink-900 flex items-center gap-2 border-b-2 bg-[#16211a] px-3 py-2">
            <span className="bg-accent h-2.5 w-2.5" />
            <span className="bg-yellow h-2.5 w-2.5" />
            <span className="bg-live h-2.5 w-2.5" />
            <span className="ml-2 font-mono text-[15px] tracking-[0.08em] text-[#9bbc0f] uppercase">
              soubhik@portfolio — 404
            </span>
          </div>
          {/* body */}
          <div className="px-4 py-5 font-mono text-[18px] leading-relaxed md:text-[20px]">
            <p className="text-[#9bbc0f]">
              <span className="text-[#5f8a3c]">portfolio&gt;</span>{" "}
              {CMD.slice(0, typed)}
              {!doneTyping && <span className="px-blink">▮</span>}
            </p>
            {OUTPUT.slice(0, shownLines).map((l, i) => (
              <p
                key={l}
                className={
                  i === OUTPUT.length - 1 ? "text-[#e0655f]" : "text-[#cdd9b4]"
                }
              >
                {l}
              </p>
            ))}
            {allShown && (
              <p className="text-[#9bbc0f]">
                <span className="text-[#5f8a3c]">portfolio&gt;</span>{" "}
                <span className="px-blink">▮</span>
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-ink-600 font-mono text-[17px]">
            The page you&rsquo;re looking for despawned.
          </p>
          <Link
            href="/"
            className="pixel-border-sm bg-accent hover:bg-accent-hover font-pixel px-4 py-2 text-[15px] font-semibold text-white transition-colors active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            ◀ Respawn home
          </Link>
        </div>
      </div>
    </main>
  );
}
