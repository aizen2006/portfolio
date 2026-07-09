// Shared command registry — powers both the ⌘K palette and the Konami terminal.

import { profile } from "@/data/profile";

export type Command = {
  id: string;
  label: string;
  hint: string; // short description / terminal help text
  group: "Navigate" | "Links" | "Actions";
  keywords?: string[];
} & (
  | { kind: "scroll"; target: string } // element selector
  | { kind: "link"; href: string; external?: boolean }
);

export const commands: Command[] = [
  { id: "home", label: "Go to Home", hint: "Top of the page", group: "Navigate", kind: "scroll", target: "#top" },
  { id: "projects", label: "Go to Projects", hint: "Selected work", group: "Navigate", kind: "scroll", target: "#projects" },
  { id: "experience", label: "Go to Experience", hint: "Career history", group: "Navigate", kind: "scroll", target: "#experience" },
  { id: "ai", label: "Go to AI Showcase", hint: "AI beyond chatbots", group: "Navigate", kind: "scroll", target: "#ai" },
  { id: "about", label: "Go to About", hint: "Player profile", group: "Navigate", kind: "scroll", target: "#about" },
  { id: "contact", label: "Go to Contact", hint: "Get in touch", group: "Navigate", kind: "scroll", target: "#contact" },
  { id: "book", label: "Book a meeting", hint: "cal.com", group: "Actions", keywords: ["call", "calendar", "meet"], kind: "link", href: "https://cal.com/soubhik-halder", external: true },
  { id: "resume", label: "Open Resume", hint: "Download the PDF", group: "Actions", keywords: ["cv", "pdf"], kind: "link", href: profile.resumeHref, external: true },
  { id: "github", label: "Open GitHub", hint: "@aizen2006", group: "Links", kind: "link", href: "https://github.com/aizen2006", external: true },
  { id: "linkedin", label: "Open LinkedIn", hint: "Connect", group: "Links", kind: "link", href: "https://www.linkedin.com/in/soubhikhalder/", external: true },
  { id: "x", label: "Open X", hint: "@lamSoubhik", group: "Links", kind: "link", href: "https://x.com/lamSoubhik", external: true },
  { id: "email", label: "Email me", hint: profile.email, group: "Links", kind: "link", href: `mailto:${profile.email}` },
];
