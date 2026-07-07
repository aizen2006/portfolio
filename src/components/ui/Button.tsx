import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "soft";

type Props = {
  variant?: ButtonVariant;
  href?: string;
  external?: boolean;
  download?: boolean;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  "data-cursor"?: string;
  children: React.ReactNode;
};

// Ember buttons: coral pill (primary), white outline pill (secondary),
// ghost text button, soft surface pill. Pills are 999px; no heavy shadows.
const base =
  "inline-flex items-center gap-2 font-semibold text-[14px] leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants: Record<ButtonVariant, string> = {
  primary:
    "rounded-pill bg-accent text-white px-5 py-[11px] hover:bg-accent-hover",
  secondary:
    "rounded-pill bg-surface text-ink-900 border border-line-strong px-5 py-[11px] hover:border-ink-900",
  ghost:
    "rounded-sm text-ink-900 px-3 py-[11px] hover:bg-surface-2",
  soft: "rounded-pill bg-bg text-ink-900 border border-line-strong px-4 py-2 text-[13px] hover:border-ink-900",
};

export function Button({
  variant = "primary",
  href,
  external,
  download,
  arrow,
  className,
  onClick,
  children,
  ...rest
}: Props) {
  const content = (
    <>
      {children}
      {arrow && <span aria-hidden>→</span>}
    </>
  );
  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        data-cursor={rest["data-cursor"] ?? "button"}
        {...(download ? { download: "" } : {})}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={classes}
      data-cursor={rest["data-cursor"] ?? "button"}
    >
      {content}
    </button>
  );
}
