import type { Command } from "@/data/commands";
import { scrollToEl } from "@/lib/lenis";

/** Executes a command from the shared registry (used by ⌘K and the terminal). */
export function runCommand(cmd: Command) {
  if (cmd.kind === "scroll") {
    const el = document.querySelector(cmd.target);
    if (el) scrollToEl(el);
    return;
  }
  // link
  if (cmd.external) {
    window.open(cmd.href, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = cmd.href;
  }
}
