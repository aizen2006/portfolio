"use client";

import { useRef, useState } from "react";

/** Click-to-copy email chip with a brief ✓ confirmation. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      title="Copy email"
      className="text-fg2 hover:text-fg group inline-flex items-center gap-1 font-mono text-[12px] transition-colors"
    >
      {email}
      <span className={copied ? "text-green" : "text-fg3 group-hover:text-fg2"}>
        {copied ? "✓" : "⧉"}
      </span>
    </button>
  );
}
