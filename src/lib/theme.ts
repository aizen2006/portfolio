// Theme switching: `.dark` on <html>, persisted to localStorage. The inline
// no-FOUC script in layout.tsx applies the stored/system theme before paint.

export function isDark(): boolean {
  return (
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("dark")
  );
}

type Origin = { x: number; y: number };

/**
 * Flip the theme. When the browser supports the View Transitions API (and the
 * user hasn't asked for reduced motion), the new theme is revealed with a
 * circular wipe expanding from `origin` — the point the user clicked — so the
 * colour appears to flow across the page. Everywhere else it flips instantly.
 */
export function toggleTheme(origin?: Origin): boolean {
  const dark = !isDark();

  const apply = () => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* private mode etc. */
    }
  };

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };
  const reduced =
    typeof matchMedia !== "undefined" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!doc.startViewTransition || reduced) {
    apply();
    return dark;
  }

  // Default the wipe origin to the top-right, where the toggle sits, so the
  // command-palette path (no click coords) still animates sensibly.
  const x = origin?.x ?? window.innerWidth - 24;
  const y = origin?.y ?? 24;

  const transition = doc.startViewTransition(apply);
  transition.ready
    .then(() => {
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 480,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      /* transition was skipped/interrupted — theme is already applied */
    });

  return dark;
}

/** Runs before paint (inlined in <head>) to avoid a theme flash. */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})()`;
