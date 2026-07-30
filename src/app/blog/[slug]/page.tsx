import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getAllSlugs, getPostBySlug } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

const AUTHOR = "Soubhik Halder";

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
  const { post } = data;
  return {
    title: post.title,
    description: post.description,
    // Canonical stops the post being read as a duplicate of any /blog?filter=
    // or trailing-slash variant that links to it.
    alternates: { canonical: post.href },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: post.href,
      publishedTime: post.isoDate,
      authors: [AUTHOR],
      tags: [post.category],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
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

  // "Continue reading" — surface up to two more posts, preferring the same
  // category, then filling with the next most recent so the block is never
  // half-empty on a small blog.
  const others = getAllPosts().filter((p) => p.slug !== slug);
  const related = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 2);

  // BlogPosting structured data — lets search engines attach the author,
  // publish date and headline to the result rather than guessing them.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    articleSection: post.category,
    author: { "@type": "Person", name: AUTHOR, url: SITE_URL },
    publisher: { "@type": "Person", name: AUTHOR, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}${post.href}`,
    url: `${SITE_URL}${post.href}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href="/blog"
        className="text-fg3 hover:text-fg mb-6 inline-block text-[12px] transition-colors"
      >
        ← Back to blog
      </Link>
      <header className="mb-8">
        <p className="text-fg3 mb-2 font-mono text-[11px] tracking-wider uppercase">
          {post.category} · {post.readingTime} ·{" "}
          <time dateTime={post.isoDate}>{post.date}</time>
        </p>
        <h1 className="text-fg text-[24px] font-semibold tracking-tight">
          {post.title}
        </h1>
      </header>
      <div
        className="prose prose-sm dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      {related.length > 0 && (
        <nav
          aria-label="Continue reading"
          className="border-line mt-12 border-t pt-6"
        >
          <h2 className="text-fg3 mb-2 font-mono text-[11px] tracking-wider uppercase">
            Continue reading
          </h2>
          <ul>
            {related.map((p) => (
              <li key={p.slug} className="border-line border-b last:border-b-0">
                <Link href={p.href} className="group block py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-fg group-hover:text-coral text-[14px] font-semibold transition-colors">
                      {p.title}
                    </span>
                    <span className="text-fg3 shrink-0 font-mono text-[11px]">
                      {p.date}
                    </span>
                  </div>
                  <p className="text-fg2 mt-1 text-[13px] leading-relaxed">
                    {p.description}
                  </p>
                  <span className="text-fg3 mt-1.5 inline-block font-mono text-[11px]">
                    {p.category} · {p.readingTime}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
