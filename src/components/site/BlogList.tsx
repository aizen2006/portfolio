import Link from "next/link";
import type { Post } from "@/lib/blog";

function Row({ post }: { post: Post }) {
  return (
    <li className="border-line border-b last:border-b-0">
      <a href={post.href} className="group block py-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-fg group-hover:text-coral text-[14px] font-semibold transition-colors">
            {post.title}
          </span>
          <span className="text-fg3 shrink-0 font-mono text-[11px]">{post.date}</span>
        </div>
        <p className="text-fg2 mt-1 text-[13px] leading-relaxed">{post.description}</p>
        <span className="text-fg3 mt-1.5 inline-block font-mono text-[11px]">
          {post.category} · {post.readingTime}
        </span>
      </a>
    </li>
  );
}

/** ramx-style blog rows. `limit` for the homepage teaser. */
export function BlogList({ posts, limit }: { posts: Post[]; limit?: number }) {
  const shown = limit ? posts.slice(0, limit) : posts;
  return (
    <>
      <ul>
        {shown.map((p) => (
          <Row key={p.slug} post={p} />
        ))}
      </ul>
      {limit && posts.length > limit && (
        <Link
          href="/blog"
          className="text-fg2 hover:text-fg mt-3 inline-block text-[13px] underline-offset-4 hover:underline"
        >
          Show all blogs →
        </Link>
      )}
    </>
  );
}
