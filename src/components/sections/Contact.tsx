"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Section, SectionKicker } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { DiagramCard } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

const STEPS = ["Incoming request", "Validating", "Sending", "Delivered"];

const LINKS = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/soubhikhalder/" },
  { label: "GitHub", href: "https://github.com/aizen2006" },
  { label: "X", href: "https://x.com/lamSoubhik" },
];

// Contact as an incoming request that runs through validation to delivery.
export function Contact() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
      if (prefersReducedMotion()) {
        gsap.set(steps, { autoAlpha: 1 });
        gsap.set(el.querySelector("[data-delivered]"), { autoAlpha: 1 });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 75%", once: true },
      });
      steps.forEach((s) => {
        tl.to(s, { autoAlpha: 1, x: 0, duration: 0.35, ease: "power2.out" }, ">0.25");
        tl.fromTo(
          s.querySelector("[data-tick]"),
          { scale: 0 },
          { scale: 1, duration: 0.3, ease: "back.out(2)" },
          ">-0.1",
        );
      });
      tl.to("[data-delivered]", { autoAlpha: 1, y: 0, duration: 0.4 }, ">0.1");
      ScrollTrigger.refresh();
    },
    { scope: ref },
  );

  return (
    <Section id="contact" label="Contact">
      <Container>
        <SectionKicker index="09">Contact</SectionKicker>
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <Reveal className="max-w-xl">
            <h2 className="text-ink-900 font-newsreader text-[32px] leading-[1.05] font-medium tracking-[-0.02em] md:text-[48px]">
              Send a request.
              <br />
              <span className="italic">I&rsquo;ll respond.</span>
            </h2>
            <p className="text-ink-600 mt-5 text-[17px] leading-[1.55]">
              Building something in full-stack, AI or automation? Let&rsquo;s
              talk. Average response under 24 hours.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`mailto:${profile.email}`} variant="primary" arrow>
                {profile.email}
              </Button>
              {LINKS.slice(1).map((l) => (
                <Button key={l.label} href={l.href} variant="soft" external>
                  {l.label}
                </Button>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div ref={ref}>
              <DiagramCard label="POST /contact">
                <ul className="space-y-2 py-1">
                  {STEPS.map((s, i) => (
                    <li
                      key={s}
                      data-step
                      className="translate-x-3 opacity-0 flex items-center gap-3 font-mono text-[13px]"
                    >
                      <span
                        data-tick
                        className={
                          i === STEPS.length - 1
                            ? "text-live inline-flex h-4 w-4 items-center justify-center"
                            : "text-accent inline-flex h-4 w-4 items-center justify-center"
                        }
                      >
                        {i === STEPS.length - 1 ? "✔" : "→"}
                      </span>
                      <span className="text-ink-700">{s}</span>
                    </li>
                  ))}
                </ul>
                <div
                  data-delivered
                  className="border-line mt-4 translate-y-2 border-t pt-4 opacity-0"
                >
                  <p className="text-ink-400 font-mono text-[12px]">
                    status: <span className="text-live">200 OK</span> · meeting
                    confirmed
                  </p>
                </div>
              </DiagramCard>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
