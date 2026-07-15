import type { Metadata } from "next";
import { PageTitle } from "@/components/ui/Section";
import { BlogFilter } from "@/components/site/BlogFilter";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts, tutorials, and insights on engineering and AI.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <PageTitle
        title="BLOG"
        subtitle="Thoughts, tutorials, and insights on engineering and AI."
      />
      <BlogFilter posts={posts} />
    </>
  );
}
