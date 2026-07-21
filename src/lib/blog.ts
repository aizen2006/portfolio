// Server-only Markdown blog. To add a post: drop a new .md file into
// src/content/blog/ with the frontmatter shown below — no code changes.
//
// ---
// title: "Post title"
// description: "One-line summary shown in the list."
// category: "Engineering"
// date: "2026-06-01"       (ISO, used for sorting + display formatting)
// readingTime: "6 min"
// ---
// Markdown body here.

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const CONTENT_DIR = path.join(process.cwd(), "src/content/blog");

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string; // formatted for display, e.g. "May 28, 2026"
  isoDate: string; // raw frontmatter date, for <time datetime> and metadata
  readingTime: string;
  href: string;
};

type Frontmatter = {
  title: string;
  description: string;
  category: string;
  date: string; // ISO, from frontmatter
  readingTime: string;
};

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** GitHub-style heading slug, so in-post "Table of Contents" links resolve. */
function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * remark-html emits bare <h2>…<h6> with no ids. Adding them lets long posts
 * carry a working table of contents and lets search engines deep-link a
 * single section. Duplicate headings get a -1, -2 … suffix.
 */
function addHeadingIds(html: string): string {
  const seen = new Map<string, number>();
  return html.replace(
    /<h([2-6])>([\s\S]*?)<\/h\1>/g,
    (_match, level: string, inner: string) => {
      const base = slugifyHeading(inner.replace(/<[^>]+>/g, ""));
      if (!base) return _match;
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count}`;
      return `<h${level} id="${id}">${inner}</h${level}>`;
    },
  );
}

function readSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

function readFrontmatter(slug: string): { data: Frontmatter; content: string } | null {
  const file = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);
  return { data: data as Frontmatter, content };
}

/** All posts, newest first. Used by the blog list, filter, and home teaser. */
export function getAllPosts(): Post[] {
  return readSlugs()
    .map((slug) => {
      const parsed = readFrontmatter(slug);
      if (!parsed) return null;
      const { data } = parsed;
      const post: Post = {
        slug,
        title: data.title,
        description: data.description,
        category: data.category,
        date: formatDate(data.date),
        isoDate: data.date,
        readingTime: data.readingTime,
        href: `/blog/${slug}`,
      };
      return { post, sortKey: data.date };
    })
    .filter((p): p is { post: Post; sortKey: string } => p !== null)
    .sort((a, b) => b.sortKey.localeCompare(a.sortKey))
    .map((p) => p.post);
}

export function getAllSlugs(): string[] {
  return readSlugs();
}

/** One post with its body rendered to HTML, or null if the slug doesn't exist. */
export async function getPostBySlug(
  slug: string,
): Promise<{ post: Post; contentHtml: string } | null> {
  const parsed = readFrontmatter(slug);
  if (!parsed) return null;
  const { data, content } = parsed;
  const processed = await remark().use(remarkHtml).process(content);
  return {
    post: {
      slug,
      title: data.title,
      description: data.description,
      category: data.category,
      date: formatDate(data.date),
      isoDate: data.date,
      readingTime: data.readingTime,
      href: `/blog/${slug}`,
    },
    contentHtml: addHeadingIds(processed.toString()),
  };
}
