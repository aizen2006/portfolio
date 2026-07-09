// Shared command registry — powers both the ⌘K palette and the Konami terminal.

import { profile } from "@/data/profile";

export type Command = {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Links" | "Actions";
  keywords?: string[];
} & (
  | { kind: "scroll"; target: string } // element selector (home sections)
  | { kind: "link"; href: string; external?: boolean }
  | { kind: "action"; action: "toggle-theme" }
);

export const commands: Command[] = [
  { id: "home", label: "Go to Home", hint: "/", group: "Navigate", kind: "link", href: "/" },
  { id: "work", label: "Go to Work", hint: "Experience in detail", group: "Navigate", keywords: ["experience"], kind: "link", href: "/work" },
  { id: "blog", label: "Go to Blog", hint: "Posts & notes", group: "Navigate", keywords: ["writing", "articles"], kind: "link", href: "/blog" },
  { id: "resume-page", label: "Go to Resume", hint: "View the CV", group: "Navigate", keywords: ["cv"], kind: "link", href: "/resume" },
  { id: "projects", label: "Jump to Projects", hint: "On the home page", group: "Navigate", kind: "scroll", target: "#projects" },
  { id: "contact", label: "Jump to Contact", hint: "Get in touch", group: "Navigate", kind: "scroll", target: "#contact" },
  { id: "theme", label: "Toggle theme", hint: "Light ↔ dark", group: "Actions", keywords: ["dark", "light", "mode"], kind: "action", action: "toggle-theme" },
  { id: "book", label: "Book a meeting", hint: "cal.com", group: "Actions", keywords: ["call", "calendar", "meet"], kind: "link", href: "https://cal.com/soubhik-halder", external: true },
  { id: "resume-pdf", label: "Download Resume PDF", hint: "Soubhik_Halder.pdf", group: "Actions", keywords: ["cv", "pdf"], kind: "link", href: profile.resumeHref, external: true },
  { id: "github", label: "Open GitHub", hint: "@aizen2006", group: "Links", kind: "link", href: "https://github.com/aizen2006", external: true },
  { id: "linkedin", label: "Open LinkedIn", hint: "Connect", group: "Links", kind: "link", href: "https://www.linkedin.com/in/soubhikhalder/", external: true },
  { id: "x", label: "Open X", hint: "@lamSoubhik", group: "Links", kind: "link", href: "https://x.com/lamSoubhik", external: true },
  { id: "email", label: "Email me", hint: profile.email, group: "Links", kind: "link", href: `mailto:${profile.email}` },
];
