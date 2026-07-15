import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPostBySlug(slug);
  if (!data) return {};
  return { title: data.post.title, description: data.post.description };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getPostBySlug(slug);
  if (!data) notFound();
  const { post, contentHtml } = data;

  return (
    <article>
      <Link
        href="/blog"
        className="text-fg3 hover:text-fg mb-6 inline-block text-[12px] transition-colors"
      >
        ← Back to blog
      </Link>
      <header className="mb-8">
        <p className="text-fg3 mb-2 font-mono text-[11px] tracking-wider uppercase">
          {post.category} · {post.readingTime} · {post.date}
        </p>
        <h1 className="text-fg text-[24px] font-semibold tracking-tight">
          {post.title}
        </h1>
      </header>
      <div
        className="prose prose-sm dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
    </article>
  );
}
