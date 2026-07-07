import { Section, SectionKicker } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

// One idea per screen: the engineering thesis, set large in Fraunces.
export function Identity() {
  return (
    <Section id="identity" label="Identity">
      <Container>
        <SectionKicker index="01">Identity</SectionKicker>
        <Reveal className="max-w-4xl">
          <h2 className="text-graphite text-[32px] leading-[1.15] tracking-[-0.8px] sm:text-[40px] md:text-[54px] md:leading-[1.1] md:tracking-[-1.08px]">
            {profile.thesis}
          </h2>
        </Reveal>
        <Reveal className="mt-16 grid gap-8 sm:grid-cols-3">
          {[
            { k: "Focus", v: "Systems & AI" },
            { k: "Based in", v: profile.location },
            { k: "Runs on", v: "Curiosity + coffee" },
          ].map((item) => (
            <div key={item.k} className="border-mist border-t pt-4">
              <p className="text-ash font-mono text-[13px] tracking-[-0.13px] uppercase">
                {item.k}
              </p>
              <p className="text-graphite mt-1 text-[18px] tracking-[-0.18px]">
                {item.v}
              </p>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
