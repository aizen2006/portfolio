import { cn } from "@/lib/cn";

/** Centered page column. Ember: 1280 max, ~1100 content width. */
export function Container({
  className,
  wide,
  children,
}: {
  className?: string;
  /** Use the wider 1280 track instead of the 1100 reading track. */
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 md:px-10",
        wide ? "max-w-[1280px]" : "max-w-[1100px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
