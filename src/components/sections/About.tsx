import { Section, SectionKicker } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

// Editorial about: serif heading, philosophy copy, monochrome portrait.
export function About() {
  return (
    <Section id="about" label="About">
      <Container>
        <SectionKicker index="01">About</SectionKicker>
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <Reveal>
            {/* Monochrome portrait placeholder — swap for a real image later */}
            <div
              className="group border-line bg-surface-2 relative aspect-[4/5] overflow-hidden rounded-lg border"
              data-cursor="zoom"
            >
              <div className="from-ink-900/5 to-ink-900/20 absolute inset-0 bg-gradient-to-br" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-ink-400 font-newsreader text-[120px] leading-none opacity-40 transition-transform duration-700 group-hover:scale-105">
                  SH
                </span>
              </div>
              <div className="text-ink-500 absolute bottom-3 left-4 font-mono text-[11px] tracking-[0.14em] uppercase">
                Soubhik Halder
              </div>
            </div>
          </Reveal>

          <Reveal>
            <h2 className="text-ink-900 font-newsreader text-[30px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[40px]">
              I build products, not just code.
            </h2>
            <div className="text-ink-600 mt-6 space-y-5 text-[17px] leading-[1.6]">
              {profile.aboutParagraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="border-line mt-8 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4">
              {[
                { k: "Focus", v: "Systems & AI" },
                { k: "Based in", v: profile.location },
                { k: "Degree", v: "B.Tech CSE" },
                { k: "Approach", v: "Ship & iterate" },
              ].map((i) => (
                <div key={i.k}>
                  <p className="text-ink-400 font-mono text-[10px] tracking-[0.14em] uppercase">
                    {i.k}
                  </p>
                  <p className="text-ink-900 mt-1 text-[15px]">{i.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
