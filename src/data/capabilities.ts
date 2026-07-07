// The engineering pipeline. Tools are real, from the résumé skills section.

export type PipelineStage = {
  key: string;
  label: string;
  blurb: string;
  tools: string[];
};

export const pipeline: PipelineStage[] = [
  {
    key: "idea",
    label: "Idea",
    blurb: "Scope the problem, model the domain, decide what to build.",
    tools: ["Product thinking", "System design", "Data modeling"],
  },
  {
    key: "frontend",
    label: "Frontend",
    blurb: "Interfaces that stay fast and legible under real data.",
    tools: ["React", "Next.js", "TypeScript", "TailwindCSS"],
  },
  {
    key: "backend",
    label: "Backend",
    blurb: "APIs, auth, and services that hold up under load.",
    tools: ["Node.js", "Express", "Elysia", "PostgreSQL", "Redis", "BullMQ"],
  },
  {
    key: "infrastructure",
    label: "Infrastructure",
    blurb: "Queues, caching and delivery tuned for the workload.",
    tools: ["Redis", "BullMQ", "Docker", "CI/CD"],
  },
  {
    key: "ai",
    label: "AI",
    blurb: "Agents, retrieval and tool-calling wired into the product.",
    tools: ["OpenAI SDK", "AI Agents", "RAG", "Pinecone", "Qdrant"],
  },
  {
    key: "deployment",
    label: "Deployment",
    blurb: "Ship it, watch it, keep it up.",
    tools: ["Vercel", "Railway", "Render", "Monitoring"],
  },
];
