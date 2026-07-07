import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";

/** Ember footer — editorial statement + mono meta row. */
export function Footer() {
  return (
    <footer className="border-line border-t">
      <Container className="py-16 md:py-20">
        <p className="text-ink-900 font-newsreader max-w-2xl text-[32px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[44px]">
          Software should disappear.{" "}
          <span className="text-ink-400 italic">The experience shouldn&rsquo;t.</span>
        </p>
        <div className="border-line text-ink-400 mt-12 flex flex-col justify-between gap-6 border-t pt-6 font-mono text-[11px] tracking-[0.04em] sm:flex-row sm:items-center">
          <span className="uppercase">Ember · Soubhik Halder</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink-900 transition-colors"
                data-cursor="button"
              >
                {s.label} ↗
              </a>
            ))}
          </div>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </Container>
    </footer>
  );
}
