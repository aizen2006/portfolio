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
    status: "shipped",
    summary: "Built and shipped genexecutive.in",
    changes: [
      "Developed genexecutive.in on a modern, responsive stack",
      "Delivered a 100% mobile-responsive experience",
      "Optimised performance, SEO and accessibility to a 95+ Lighthouse score",
      "Built a scalable, reusable codebase for faster feature work",
    ],
    tech: ["Next.js", "React", "TailwindCSS","GSAP"],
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
      "Built the business dashboard for module metrics and analytics",
      "Full-stack app with React + Supabase and AI agents generating client insights",
      "Grew to 50+ daily active users as an integral part of the business",
      "Drove a 15% increase in ARR through the analytics product",
    ],
    tech: ["React", "Supabase", "AI Agents", "PostgreSQL"],
  },
];
