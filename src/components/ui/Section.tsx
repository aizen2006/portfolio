import { cn } from "@/lib/cn";

/** Semantic section landmark with quiet vertical rhythm. */
export function Section({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-label={label}
      data-section={id}
      className={cn("scroll-mt-24 py-8", className)}
    >
      {children}
    </section>
  );
}

/** Plain section heading, optionally with a trailing action (e.g. Show all). */
export function SectionHeading({
  children,
  action,
}: {
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-baseline justify-between">
      <h2 className="text-fg text-[16px] font-semibold">{children}</h2>
      {action}
    </div>
  );
}

/** Page title for /work, /blog, /resume — the pixel voice, kept small. */
export function PageTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="mb-8">
      <h1 className="text-fg font-display text-[15px] leading-[1.8] tracking-wide md:text-[17px]">
        {title}
      </h1>
      {subtitle && <p className="text-fg2 mt-2 text-[14px]">{subtitle}</p>}
    </header>
  );
}
