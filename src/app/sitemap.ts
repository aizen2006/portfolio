import type { MetadataRoute } from "next";
import { ROUTES, SITE_URL } from "@/lib/site";
import { getAllPosts } from "@/lib/blog";

// Served at /sitemap.xml.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries = ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "/blog" ? ("weekly" as const) : ("monthly" as const),
    priority,
  }));

  // Posts report their own publish date — a build-time `new Date()` would tell
  // crawlers every post changed on every deploy, which devalues the signal.
  const postEntries = getAllPosts().map((post) => ({
    url: `${SITE_URL}${post.href}`,
    lastModified: new Date(`${post.isoDate}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
