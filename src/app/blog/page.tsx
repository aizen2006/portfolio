import type { Metadata } from "next";
import { PageTitle } from "@/components/ui/Section";
import { BlogFilter } from "@/components/site/BlogFilter";

export const metadata: Metadata = {
  title: "Blog — Soubhik Halder",
  description: "Thoughts, tutorials, and insights on engineering and AI.",
};

export default function BlogPage() {
  return (
    <>
      <PageTitle
        title="BLOG"
        subtitle="Thoughts, tutorials, and insights on engineering and AI."
      />
      <BlogFilter />
    </>
  );
}
