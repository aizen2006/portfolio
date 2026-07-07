/** Ember quote/callout: giant Newsreader open-quote, editorial text + attribution. */
export function Quote({
  children,
  cite,
}: {
  children: React.ReactNode;
  cite?: string;
}) {
  return (
    <figure className="bg-surface border-line relative overflow-hidden rounded-lg border px-8 py-10 md:px-12 md:py-14">
      <span
        aria-hidden
        className="text-surface-2 font-newsreader pointer-events-none absolute top-1 left-5 text-[160px] leading-none select-none md:text-[220px]"
      >
        &ldquo;
      </span>
      <blockquote className="relative">
        <p className="text-ink-700 font-newsreader text-[26px] leading-[1.25] tracking-[-0.01em] italic md:text-[34px]">
          {children}
        </p>
        {cite && (
          <figcaption className="text-ink-400 mt-5 font-mono text-[13px]">
            — {cite}
          </figcaption>
        )}
      </blockquote>
    </figure>
  );
}
