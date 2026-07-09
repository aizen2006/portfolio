import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ProfileHeader } from "@/components/site/ProfileHeader";
import { ExperienceList } from "@/components/site/ExperienceList";
import { ProjectList } from "@/components/site/ProjectList";
import { BlogList } from "@/components/site/BlogList";
import { Connect } from "@/components/site/Connect";

// Content-first single column: profile → experience → projects → blog → connect.
export default function Home() {
  return (
    <>
      <ProfileHeader />

      <Section id="experience" label="Experience">
        <SectionHeading
          action={
            <Link
              href="/work"
              className="text-fg3 hover:text-fg text-[12px] transition-colors"
            >
              Show all →
            </Link>
          }
        >
          Experience
        </SectionHeading>
        <ExperienceList />
      </Section>

      <Section id="projects" label="Projects">
        <SectionHeading>Projects</SectionHeading>
        <ProjectList />
      </Section>

      <Section id="blog" label="Blog">
        <SectionHeading
          action={
            <Link
              href="/blog"
              className="text-fg3 hover:text-fg text-[12px] transition-colors"
            >
              Show all →
            </Link>
          }
        >
          Blog
        </SectionHeading>
        <BlogList limit={3} />
      </Section>

      <Section id="contact" label="Contact">
        <Connect />
      </Section>
    </>
  );
}
