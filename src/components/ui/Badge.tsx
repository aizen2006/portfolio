import { cn } from "@/lib/cn";

type Tone = "live" | "working" | "draft";

// Ember status badges. Coral = live/shipped, moss = working, outline = draft.
export function Badge({
  tone = "live",
  children,
}: {
  tone?: Tone;
  children: React.ReactNode;
}) {
  if (tone === "draft") {
    return (
      <span className="text-ink-500 border-line-strong inline-flex items-center rounded-pill border px-[11px] py-1 text-[12px] font-medium">
        {children}
      </span>
    );
  }
  const dotAndText =
    tone === "working"
      ? "text-live"
      : "text-accent";
  const bg = tone === "working" ? "bg-live-tint" : "bg-accent-tint";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-[11px] py-1 text-[12px] font-semibold",
        bg,
        dotAndText,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "working" ? "bg-live" : "bg-accent",
        )}
      />
      {children}
    </span>
  );
}
