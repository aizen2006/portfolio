// Real projects from the résumé. Each renders as a "desktop app" window with
// an animated architecture flow (`arch`) and structured case-study fields.

export type ArchNode = {
  id: string;
  label: string;
  kind?: "edge" | "core" | "data" | "ai";
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: "live" | "working" | "open-source";
  role: string;
  problem: string;
  solution: string;
  challenges: string[];
  results: string[];
  stack: string[];
  tags: string[]; // for the scripted assistant / filters
  arch: ArchNode[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "marketsage",
    name: "MarketSage",
    tagline: "A multi-agent finance assistant for a new generation.",
    status: "live",
    role: "Full stack + AI",
    problem:
      "Retail investors drown in scattered data and slow, shallow research. They need finance answers that are fast, deep, and actually grounded in real market data.",
    solution:
      "A multi-agent research system that orchestrates specialised agents for quick analysis, deep research, and memo generation — with streaming chat and answers backed by live finance APIs used as tools.",
    challenges: [
      "Orchestrated multiple agents with clear hand-offs so quick and deep research don't collide.",
      "Grounded every answer in real finance data by exposing APIs as callable tools.",
      "Streamed long-running agent output token-by-token for a responsive chat feel.",
    ],
    results: [
      "Quick analysis, deep research, memos, and streaming chat in one system.",
      "Answers backed by real market data instead of model guesses.",
    ],
    stack: ["Elysia.js", "Next.js", "OpenAI Agents SDK", "Qdrant", "PostgreSQL"],
    tags: ["ai", "backend", "full-stack", "agents"],
    arch: [
      { id: "user", label: "User", kind: "edge" },
      { id: "api", label: "Elysia API", kind: "core" },
      { id: "orchestrator", label: "Agent Orchestrator", kind: "ai" },
      { id: "tools", label: "Finance API Tools", kind: "ai" },
      { id: "vector", label: "Qdrant", kind: "data" },
      { id: "db", label: "PostgreSQL", kind: "data" },
      { id: "stream", label: "Streaming Chat", kind: "edge" },
    ],
    links: [{ label: "Case study", href: "#" }],
  },
  {
    slug: "bunplexity",
    name: "Bunplexity",
    tagline: "An open-source agentic search engine with voice + GenAI.",
    status: "open-source",
    role: "Full stack",
    problem:
      "Answer engines are powerful but closed. Developers want a self-hostable, plug-in-your-own-keys agentic search they can actually read and extend.",
    solution:
      "A full-stack answer engine with agentic search, voice transcription, and GenAI responses — open source, so you plug in API keys and it works.",
    challenges: [
      "Kept the whole pipeline pluggable so it runs on your own keys with zero lock-in.",
      "Wired voice transcription into the query path for hands-free search.",
      "Cached expensive agent + model calls in Redis to keep responses snappy.",
    ],
    results: [
      "Agentic search, voice transcription, and GenAI answers out of the box.",
      "Fully open source — read it, fork it, ship it.",
    ],
    stack: ["Next.js", "Express", "Redis", "Nvidia NIM", "Pinecone"],
    tags: ["ai", "full-stack", "open-source"],
    arch: [
      { id: "browser", label: "Browser", kind: "edge" },
      { id: "api", label: "Express API", kind: "core" },
      { id: "agent", label: "Search Agent", kind: "ai" },
      { id: "nim", label: "Nvidia NIM", kind: "ai" },
      { id: "vector", label: "Pinecone", kind: "data" },
      { id: "cache", label: "Redis", kind: "data" },
      { id: "answer", label: "Answer", kind: "edge" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/aizen2006" }],
  },
  {
    slug: "mailformee",
    name: "Mailformee",
    tagline: "An email assistant that lives in your browser.",
    status: "live",
    role: "Full stack + AI",
    problem:
      "Writing replies, follow-ups, and cold emails eats hours — and generic AI drafts don't sound like you.",
    solution:
      "An AI-powered Chrome extension that learns your writing style and generates personalised replies, follow-ups, and cold emails — sent via Gmail in a single click, natively in the browser.",
    challenges: [
      "Captured and applied each user's writing style so drafts sound authentically theirs.",
      "Built the whole flow as a browser-native extension with Plasmo for one-click send.",
      "Ran agentic drafting against Gmail context without leaving the inbox.",
    ],
    results: [
      "Reduced email drafting to a single click with style-matched output.",
      "Fully automated reply, follow-up, and cold-email workflows in Gmail.",
    ],
    stack: ["Plasmo", "React", "Elysia.js", "AI Agent SDK"],
    tags: ["ai", "automation", "full-stack"],
    arch: [
      { id: "gmail", label: "Gmail", kind: "edge" },
      { id: "ext", label: "Extension", kind: "core" },
      { id: "style", label: "Style Model", kind: "ai" },
      { id: "agent", label: "Drafting Agent", kind: "ai" },
      { id: "send", label: "One-click Send", kind: "edge" },
    ],
    links: [{ label: "Live", href: "#" }],
  },
];
