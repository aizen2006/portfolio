"use client";

import { useState } from "react";
import { isDark, toggleTheme } from "@/lib/theme";
import { PixelIcon } from "@/components/ui/PixelIcon";

/** Sun/moon switch. Lazy-inits from the class the no-FOUC script already set. */
export function ThemeToggle() {
  const [dark, setDark] = useState(() => isDark());

  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={(e) => setDark(toggleTheme({ x: e.clientX, y: e.clientY }))}
      className="text-fg2 hover:text-fg hover:bg-wash rounded-md p-1.5 transition-colors"
      suppressHydrationWarning
    >
      <PixelIcon name={dark ? "sun" : "moon"} size={14} />
    </button>
  );
}
