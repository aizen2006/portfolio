import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

type Props = {
  variant?: ButtonVariant;
  href?: string;
  external?: boolean;
  download?: boolean;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
};

// Quiet buttons: ink pill primary, hairline secondary, text ghost.
const base =
  "inline-flex items-center gap-1.5 text-[13px] font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg select-none";

const variants: Record<ButtonVariant, string> = {
  primary:
    "rounded-full bg-fg text-bg px-4 py-[9px] hover:opacity-85",
  secondary:
    "rounded-full border border-line bg-bg text-fg px-4 py-[9px] hover:bg-wash",
  ghost: "text-fg2 hover:text-fg underline-offset-4 hover:underline px-1 py-1",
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
        {...(download ? { download: "" } : {})}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
