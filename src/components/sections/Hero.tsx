"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { DiagramCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { LivingDiagram } from "@/components/viz/LivingDiagram";
import { profile } from "@/data/profile";

// Editorial hero with a living system diagram on the right.
export function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set("[data-hero]", { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        "[data-hero]",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.2,
        },
      );
    },
    { scope: root },
  );

  return (
    <div ref={root} id="top" className="relative">
      <Container wide className="grid items-center gap-12 pt-36 pb-24 md:grid-cols-[1.1fr_0.9fr] md:pt-44 md:pb-32">
        <div>
          <div data-hero className="mb-6 flex items-center gap-3">
            <Badge tone="working">Available for work</Badge>
            <span className="text-ink-400 font-mono text-[11px] tracking-[0.18em] uppercase">
              {profile.role}
            </span>
          </div>
          <h1
            data-hero
            className="text-ink-900 font-newsreader text-[48px] leading-[0.98] font-medium tracking-[-0.02em] sm:text-[64px] md:text-[76px]"
          >
            {profile.heroHeadline[0]}
            <br />
            <span className="italic">{profile.heroHeadline[1]}</span>
          </h1>
          <p
            data-hero
            className="text-ink-600 mt-7 max-w-xl text-[17px] leading-[1.55]"
          >
            {profile.heroSub}
          </p>
          <div data-hero className="mt-9 flex flex-wrap gap-3">
            <Button href="#projects" variant="primary" arrow>
              View projects
            </Button>
            <Button href={profile.resumeHref} variant="secondary" external download>
              Download resume
            </Button>
          </div>
        </div>

        <div data-hero className="hidden md:block">
          <DiagramCard label="live system · request → response" className="h-[420px]">
            <div className="h-[360px] w-full">
              <LivingDiagram variant="hero" />
            </div>
          </DiagramCard>
        </div>
      </Container>
    </div>
  );
}
