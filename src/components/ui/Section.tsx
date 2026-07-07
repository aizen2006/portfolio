import { cn } from "@/lib/cn";

/** Semantic section landmark with editorial vertical rhythm. */
export function Section({
  id,
  label,
  className,
  wide,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      data-section={id}
      className={cn("relative w-full scroll-mt-24 py-20 md:py-28", className)}
      data-wide={wide ? "" : undefined}
    >
      {children}
    </section>
  );
}

/** Mono "Chapter NN — Label" wayfinding marker, per Ember. */
export function SectionKicker({
  index,
  children,
}: {
  index?: string;
  children: React.ReactNode;
}) {
  return (
    <p className="text-ink-400 mb-3 font-mono text-[11px] tracking-[0.2em] uppercase">
      {index && <span className="text-accent">Chapter {index} · </span>}
      {children}
    </p>
  );
}
