import type { MetadataRoute } from "next";
import { ROUTES, SITE_URL } from "@/lib/site";

// Served at /sitemap.xml.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "/blog" ? "weekly" : "monthly",
    priority,
  }));
}
