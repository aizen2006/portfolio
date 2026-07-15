import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Banner } from "@/components/site/Banner";
import { ProfileHeader } from "@/components/site/ProfileHeader";
import { ExperienceList } from "@/components/site/ExperienceList";
import { TechStack } from "@/components/site/TechStack";
import { ProjectList } from "@/components/site/ProjectList";
import { ContributionGraph } from "@/components/site/ContributionGraph";
import { BlogList } from "@/components/site/BlogList";
import { Connect } from "@/components/site/Connect";
import { getAllPosts } from "@/lib/blog";

// Content-first single column: profile → experience → tech stack → projects
// → contributions → blog → connect.
export default function Home() {
  const posts = getAllPosts();

  return (
    <>
      <Banner />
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

      <Section id="stack" label="Tech Stack">
        <SectionHeading>Tech Stack</SectionHeading>
        <TechStack />
      </Section>

      <Section id="projects" label="Projects">
        <SectionHeading>Projects</SectionHeading>
        <ProjectList />
      </Section>

      <Section id="contributions" label="Contributions">
        <SectionHeading>Contributions</SectionHeading>
        <ContributionGraph />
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
        <BlogList posts={posts} limit={3} />
      </Section>

      <Section id="contact" label="Contact">
        <Connect />
      </Section>
    </>
  );
}
