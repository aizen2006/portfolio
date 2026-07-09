import type { Metadata } from "next";
import { PageTitle } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { TagRow } from "@/components/ui/Tag";
import { commits } from "@/data/experience";

export const metadata: Metadata = {
  title: "Work — Soubhik Halder",
  description: "Work experience across companies and roles.",
};

// ramx-style /work: every experience fully expanded — role, dates, location,
// technologies & tools, and what shipped.
export default function WorkPage() {
  return (
    <>
      <PageTitle
        title="WORK EXPERIENCE"
        subtitle="My work experience across different companies and roles."
      />
      <div className="space-y-10">
        {commits.map((c) => (
          <article key={c.hash} className="border-line border-b pb-10 last:border-b-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-fg text-[15px] font-semibold">{c.company}</h2>
                  {c.status === "working" && <Badge tone="working">Working</Badge>}
                </div>
                <p className="text-fg2 mt-0.5 text-[13px]">{c.role}</p>
              </div>
              <div className="text-fg3 shrink-0 text-right font-mono text-[11px] leading-relaxed">
                <p>{c.period}</p>
                <p>{c.location}</p>
              </div>
            </div>

            <p className="text-fg3 mt-5 mb-2 font-mono text-[11px] tracking-wider uppercase">
              Technologies &amp; Tools
            </p>
            <TagRow items={c.tech} />

            <p className="text-fg3 mt-5 mb-2 font-mono text-[11px] tracking-wider uppercase">
              What I&rsquo;ve done
            </p>
            <ul className="space-y-1.5">
              {c.changes.map((ch) => (
                <li key={ch} className="text-fg2 flex gap-2 text-[13px] leading-relaxed">
                  <span className="text-fg3 mt-0.5" aria-hidden>
                    •
                  </span>
                  {ch}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
