// Experience rendered as a git log. Real roles from the résumé.

export type Commit = {
  hash: string;
  company: string;
  role: string;
  type: string; // Freelance / Remote / etc.
  period: string;
  location: string;
  status?: "working" | "shipped";
  summary: string;
  changes: string[];
  tech: string[];
};

export const commits: Commit[] = [
  {
    hash: "genexec",
    company: "GenExecutive",
    role: "Full Stack Developer",
    type: "Freelance",
    period: "May 2026 – till date",
    location: "India (Remote)",
    status: "working",
    summary: "Building and maintaining genexecutive.in",
    changes: [
      "Led development of genexecutive.in, delivering a fully responsive experience across desktop and mobile.",
      "Hit 95+ Lighthouse scores across Performance, SEO, and Accessibility.",
      "Built 10+ internal automation tools that streamline business workflows and improve operational efficiency.",
    ],
    tech: ["Next.js", "React", "TailwindCSS", "GSAP"],
  },
  {
    hash: "skillopp",
    company: "Skillopp",
    role: "Full Stack Developer",
    type: "Remote",
    period: "Sep 2025 – Feb 2026",
    location: "India (Remote)",
    status: "shipped",
    summary: "Shipped an AI-powered analytics dashboard",
    changes: [
      "Led development of an analytics dashboard so businesses can monitor key metrics and generate AI-powered insights.",
      "Built the full-stack platform with React, Supabase, and AI agents generating actionable insights from client data.",
      "Supported 50+ daily active users and drove a 15% increase in ARR through AI-powered analytics on 40K+ agent records.",
    ],
    tech: ["React", "Supabase", "AI Agents", "PostgreSQL"],
  },
];
