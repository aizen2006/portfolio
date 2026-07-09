"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { commits } from "@/data/experience";
import { profile } from "@/data/profile";

// Easter egg: the Konami code (↑↑↓↓←→←→BA) opens a full-screen terminal.
const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

const BANNER = [
  "portfolio v1.0 — terminal mode",
  "type 'help' for commands, 'exit' to leave.",
];

export function KonamiTerminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<string[]>(BANNER);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // Detect the sequence.
  useEffect(() => {
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const want = KONAMI[pos];
      if (e.key.toLowerCase() === want.toLowerCase()) {
        pos++;
        if (pos === KONAMI.length) {
          pos = 0;
          // Fresh session each time the code is entered (resets live in the
          // event callback, not in an effect body).
          setLines(BANNER);
          setInput("");
          setOpen(true);
        }
      } else {
        pos = e.key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const out: string[] = [`portfolio> ${raw}`];
    switch (cmd) {
      case "":
        break;
      case "help":
        out.push("commands: help, projects, experience, resume, contact, clear, exit");
        break;
      case "projects":
        projects.forEach((p) => out.push(`• ${p.name} — ${p.tagline}`));
        break;
      case "experience":
        commits.forEach((c) => out.push(`• ${c.company} — ${c.role} (${c.period})`));
        break;
      case "resume":
        out.push("opening resume…");
        window.open(profile.resumeHref, "_blank");
        break;
      case "contact":
        out.push(`email: ${profile.email}`);
        out.push("github: github.com/aizen2006");
        out.push("linkedin: linkedin.com/in/soubhikhalder");
        out.push("x: x.com/lamSoubhik");
        break;
      case "clear":
        setLines(BANNER);
        return;
      case "exit":
        setOpen(false);
        return;
      default:
        out.push(`command not found: ${cmd} — try 'help'`);
    }
    setLines((l) => [...l, ...out]);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "Enter") {
      run(input);
      setInput("");
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[95] bg-[#0c0b0a] px-5 py-6 font-mono text-[13px] text-[#e7e3dc] md:px-10 md:py-10"
      role="dialog"
      aria-modal="true"
      aria-label="Terminal mode"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="mb-4 flex items-center gap-2 text-[#9c958a]">
        <span className="h-2.5 w-2.5 rounded-full bg-[#d6432a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e2b04b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#2f9e5f]" />
        <span className="ml-3 tracking-[0.1em] uppercase">soubhik@portfolio</span>
      </div>
      <div className="max-h-[80vh] overflow-y-auto leading-relaxed">
        {lines.map((l, i) => (
          <p
            key={i}
            className={l.startsWith("portfolio>") ? "text-[#d6432a]" : "text-[#cfc9bf]"}
          >
            {l}
          </p>
        ))}
        <div className="mt-1 flex items-center gap-2">
          <span className="text-[#d6432a]">portfolio&gt;</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            className="flex-1 bg-transparent text-[#e7e3dc] caret-[#d6432a] outline-none"
          />
        </div>
        <div ref={endRef} />
      </div>
    </div>
  );
}
