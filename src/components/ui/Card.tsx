import { cn } from "@/lib/cn";

/** Ember content card: white surface, hairline line border, lg radius. */
export function Card({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("bg-surface border-line rounded-lg border", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

/** Frame for the ink line-art diagrams. */
export function DiagramCard({
  className,
  label,
  children,
}: {
  className?: string;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className={cn("bg-surface border-line rounded-lg border p-4", className)}>
      {label && (
        <figcaption className="text-ink-400 mb-3 font-mono text-[10px] tracking-[0.15em] uppercase">
          {label}
        </figcaption>
      )}
      {children}
    </figure>
  );
}
