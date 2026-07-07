import { Section, SectionKicker } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { posts } from "@/data/writing";

// Magazine-style writing cards with a subtle hover lift.
export function Writing() {
  return (
    <Section id="writing" label="Writing">
      <Container>
        <SectionKicker index="08">Writing</SectionKicker>
        <Reveal className="max-w-2xl">
          <h2 className="text-ink-900 font-newsreader text-[30px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[40px]">
            Notes on systems, AI, and craft.
          </h2>
        </Reveal>

        <Reveal className="mt-10 grid gap-5 md:grid-cols-3" stagger={0.1} y={24}>
          {posts.map((post) => (
            <a
              key={post.slug}
              href={post.href}
              data-cursor="button"
              className="group border-line bg-surface flex flex-col rounded-lg border p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="text-ink-400 mb-4 flex items-center justify-between font-mono text-[11px] tracking-[0.1em] uppercase">
                <span className="text-accent">{post.category}</span>
                <span>{post.readingTime}</span>
              </div>
              <h3 className="text-ink-900 font-newsreader text-[22px] leading-[1.15] font-medium tracking-[-0.01em]">
                {post.title}
              </h3>
              <p className="text-ink-600 mt-3 text-[14px] leading-[1.55]">
                {post.description}
              </p>
              <div className="flex-1" />
              <div className="text-ink-400 mt-6 flex items-center justify-between font-mono text-[11px]">
                <span>{post.date}</span>
                <span className="text-accent opacity-0 transition-opacity group-hover:opacity-100">
                  Read →
                </span>
              </div>
            </a>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
