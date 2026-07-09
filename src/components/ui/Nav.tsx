"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { ThemeToggle } from "@/components/os/ThemeToggle";
import { cn } from "@/lib/cn";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Blog", href: "/blog" },
  { label: "Resume", href: "/resume" },
];

// Quiet floating nav. Hides on scroll-down, returns on scroll-up.
export function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [isMac] = useState(
    () =>
      typeof navigator !== "undefined" &&
      /Mac|iPhone|iPad/i.test(navigator.userAgent),
  );
  const lastY = useRef(0);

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

  const openPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", metaKey: isMac, ctrlKey: !isMac }),
    );
  };

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "fixed inset-x-0 top-4 z-50 flex justify-center px-4 transition-transform duration-300",
        hidden && "-translate-y-[150%]",
      )}
    >
      <div className="border-line bg-bg/80 flex items-center gap-0.5 rounded-lg border p-1 shadow-sm backdrop-blur-md">
        <Link
          href="/"
          aria-label="Home"
          className="text-coral px-2 py-1.5"
        >
          <PixelIcon name="gamepad" size={14} />
        </Link>
        {LINKS.map((l) => {
          const active =
            l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors",
                active
                  ? "bg-wash text-fg"
                  : "text-fg2 hover:text-fg hover:bg-wash/60",
              )}
            >
              {l.label}
            </Link>
          );
        })}
        <button
          onClick={openPalette}
          aria-label="Open command palette"
          className="text-fg3 border-line bg-wash/50 ml-1 hidden items-center gap-1 rounded-md border px-2 py-1 font-mono text-[11px] sm:flex"
        >
          <span suppressHydrationWarning>{isMac ? "⌘" : "Ctrl"}</span>
          <span className="bg-bg border-line rounded border px-1">K</span>
        </button>
        <ThemeToggle />
      </div>
    </nav>
  );
}
