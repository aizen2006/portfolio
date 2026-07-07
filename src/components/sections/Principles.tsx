import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Quote } from "@/components/ui/Quote";
import { principles } from "@/data/principles";

// Editorial principle — a large serif callout between sections.
export function Principles() {
  const p = principles[0];
  return (
    <Section id="principles" label="Engineering principle">
      <Container>
        <Reveal>
          <Quote cite={p.cite}>{p.quote}</Quote>
        </Reveal>
      </Container>
    </Section>
  );
}
