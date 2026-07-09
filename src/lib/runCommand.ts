import type { Command } from "@/data/commands";
import { scrollToEl } from "@/lib/lenis";
import { toggleTheme } from "@/lib/theme";

/** Executes a command from the shared registry (used by ⌘K and the terminal). */
export function runCommand(cmd: Command) {
  switch (cmd.kind) {
    case "scroll": {
      const el = document.querySelector(cmd.target);
      if (el) scrollToEl(el);
      // scroll targets live on the home page — go there if needed
      else window.location.href = `/${cmd.target}`;
      return;
    }
    case "action":
      if (cmd.action === "toggle-theme") toggleTheme();
      return;
    case "link":
      if (cmd.external) window.open(cmd.href, "_blank", "noopener,noreferrer");
      else window.location.href = cmd.href;
      return;
  }
}
