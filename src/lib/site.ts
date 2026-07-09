// Canonical site config, shared by layout metadata, sitemap.ts and robots.ts.
// Set NEXT_PUBLIC_SITE_URL in .env.local / your host's env vars once the
// site has a real domain — falls back to the Vercel preview URL, then this
// placeholder, so nothing breaks before that's configured.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
  "https://soubhikhalder.com"
).replace(/\/+$/, "");

// Statically known routes. Add new top-level pages here so sitemap.ts
// picks them up automatically.
export const ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/work", priority: 0.8 },
  { path: "/blog", priority: 0.8 },
  { path: "/resume", priority: 0.6 },
];
