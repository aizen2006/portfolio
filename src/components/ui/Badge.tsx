import { cn } from "@/lib/cn";

type Tone = "live" | "working" | "neutral";

// Small quiet status pills; green carries "current/live", like ramx.
export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: Tone;
  children: React.ReactNode;
}) {
  if (tone === "neutral") {
    return (
      <span className="text-fg3 border-line inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium">
        {children}
      </span>
    );
  }
  return (
    <span
      className={cn(
        "bg-green-tint text-green inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold",
      )}
    >
      <span aria-hidden className="bg-green h-1.5 w-1.5 rounded-full" />
      {children}
    </span>
  );
}
