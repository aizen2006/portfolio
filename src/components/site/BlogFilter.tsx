"use client";

import { useMemo, useState } from "react";
import type { Post } from "@/lib/blog";
import { cn } from "@/lib/cn";

/** ramx-style blog index: category chips with counts + filtered rows. */
export function BlogFilter({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState("All");

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return [
      { name: "All", count: posts.length },
      ...[...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({ name, count })),
    ];
  }, [posts]);

  const shown = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <ul className="mb-4 flex flex-wrap gap-1.5">
        {categories.map((c) => (
          <li key={c.name}>
            <button
              onClick={() => setActive(c.name)}
              aria-pressed={active === c.name}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors",
                active === c.name
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-fg2 hover:text-fg hover:bg-wash",
              )}
            >
              {c.name} <span className="opacity-60">{c.count}</span>
            </button>
          </li>
        ))}
      </ul>

      <ul>
        {shown.map((post) => (
          <li key={post.slug} className="border-line border-b last:border-b-0">
            <a href={post.href} className="group block py-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-fg group-hover:text-coral text-[14px] font-semibold transition-colors">
                  {post.title}
                </span>
                <span className="text-fg3 shrink-0 font-mono text-[11px]">
                  {post.date}
                </span>
              </div>
              <p className="text-fg2 mt-1 text-[13px] leading-relaxed">
                {post.description}
              </p>
              <span className="text-fg3 mt-1.5 inline-block font-mono text-[11px]">
                {post.category} · {post.readingTime} · Read more →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
