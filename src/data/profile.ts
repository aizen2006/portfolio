// Real content from Soubhik Halder's résumé (public/Soubhik_Halder.pdf).

export type Social = { label: string; href: string };

export const profile = {
  name: "Soubhik Halder",
  role: "Full Stack AI Engineer",
  location: "India",
  email: "soubhik1971@gmail.com",
  githubUser: "aizen2006",
  resumeHref: "/Soubhik_Halder.pdf",
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    school: "Maharaja Surajmal Institute of Technology",
  },
  // Disciplines shown in the boot checklist.
  disciplines: [
    "Full Stack",
    "AI Systems",
    "Automation",
    "Backend",
    "Cloud",
    "Product Engineering",
  ],
  // Hero.
  heroHeadline: ["Engineering products", "that feel effortless."],
  heroSub:
    "I build production-grade software across Full Stack, AI, Automation and Cloud — scalable backend systems, AI agents, and APIs with real user value.",
  // About / philosophy.
  objective:
    "Full Stack & AI Engineer focused on scalable backend systems, AI agents, APIs, and modern web applications — production-ready software that combines great engineering with practical user value.",
  aboutParagraphs: [
    "I think in systems, not screens. Before a line of code, I care about the request that arrives, the data that moves, and the response that ships — and I design backwards from the experience I want a user to feel.",
    "My work sits where full-stack engineering meets applied AI: agentic workflows, retrieval, and automation wired into real products. I optimise for developer experience and scalability so systems stay fast to build on and cheap to run.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/aizen2006" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/soubhikhalder/" },
    { label: "X", href: "https://x.com/lamSoubhik" },
    { label: "Email", href: "mailto:soubhik1971@gmail.com" },
    { label: "Resume", href: "/Soubhik_Halder.pdf" },
  ] satisfies Social[],
};
