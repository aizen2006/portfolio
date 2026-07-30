// Real projects from GitHub's pinned repos (github.com/aizen2006). Each
// renders as a "desktop app" window with an animated architecture flow
// (`arch`) and structured case-study fields. Descriptions/links are sourced
// from each repo's actual description + homepage; challenges/results are
// the engineering narrative behind them.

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
    slug: "bunplexity",
    name: "Bunplexity",
    tagline: "An open-source AI search engine inspired by Perplexity.",
    status: "open-source",
    role: "Full stack",
    problem:
      "Answer engines are powerful but closed. Developers want a self-hostable, plug-in-your-own-keys agentic search they can actually read and extend.",
    solution:
      "A modern open-source AI search engine inspired by Perplexity AI — built with Next.js, Bun, OpenAI, Tavily, Pinecone, Redis, and PostgreSQL for real-time web search, streaming AI responses, voice transcription, and persistent conversations.",
    challenges: [
      "Kept the whole pipeline pluggable so it runs on your own keys with zero lock-in.",
      "Wired voice transcription into the query path for hands-free search.",
      "Cached expensive agent + model calls in Redis to keep responses snappy.",
    ],
    results: [
      "Real-time web search, streaming AI responses, and voice transcription out of the box.",
      "Persistent conversations, fully open source — read it, fork it, ship it.",
    ],
    stack: ["Next.js", "Bun", "OpenAI", "Tavily", "Pinecone", "Redis", "PostgreSQL"],
    tags: ["ai", "full-stack", "open-source"],
    arch: [
      { id: "browser", label: "Browser", kind: "edge" },
      { id: "api", label: "Bun API", kind: "core" },
      { id: "agent", label: "Search Agent", kind: "ai" },
      { id: "tavily", label: "Tavily", kind: "ai" },
      { id: "vector", label: "Pinecone", kind: "data" },
      { id: "cache", label: "Redis", kind: "data" },
      { id: "answer", label: "Answer", kind: "edge" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/aizen2006/Bunplexity" },
      { label: "Live", href: "https://bunplexity.vercel.app" },
    ],
  },
  {
    slug: "atlas",
    name: "Atlas",
    tagline: "A local-first multi-agent AI assistant.",
    status: "working",
    role: "Full stack + AI",
    problem:
      "Cloud AI assistants forget everything between sessions and ship your data off to someone else's servers. People want an assistant that remembers, runs on their own machine, and can actually get things done.",
    solution:
      "A local-first multi-agent AI platform with persistent memory, tool calling, and autonomous task execution — built on a modular TypeScript, Bun, SQLite, and OpenAI Agents SDK architecture for scalable agent workflows.",
    challenges: [
      "Engineered a modular multi-agent architecture on Bun + SQLite so workflows scale without a cloud backend.",
      "Implemented long-term memory and semantic search so the assistant stays context-aware across sessions.",
      "Built extensible tooling and tool calling so agents can execute tasks autonomously.",
    ],
    results: [
      "Persistent, context-aware assistance that runs local-first with your data on your machine.",
      "Autonomous task execution across a set of extensible, tool-calling agents.",
    ],
    stack: ["TypeScript", "Bun", "SQLite", "OpenAI Agents SDK"],
    tags: ["ai", "automation", "full-stack", "agents"],
    arch: [
      { id: "user", label: "User", kind: "edge" },
      { id: "atlas", label: "Atlas Core", kind: "core" },
      { id: "agents", label: "Multi-Agent Layer", kind: "ai" },
      { id: "tools", label: "Tool Calling", kind: "ai" },
      { id: "memory", label: "Memory + Semantic Search", kind: "data" },
      { id: "store", label: "SQLite", kind: "data" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/aizen2006/Atlas" }],
  },
  {
    slug: "openrouter",
    name: "OpenRouter",
    tagline: "A self-hosted, OpenRouter-style LLM gateway.",
    status: "working",
    role: "Backend",
    problem:
      "Teams calling multiple LLM providers need one stable API, provider failover, and real usage-based billing — without handing that control to a third party.",
    solution:
      "Self-hosted, OpenRouter-style LLM gateway — unified API, multi-provider routing, and usage-based billing, built as a Turborepo monorepo (Express + Drizzle/Postgres).",
    challenges: [
      "Unified multiple LLM providers behind one API with automatic routing and failover.",
      "Tracked per-request usage for accurate, usage-based billing.",
      "Queued and rate-limited provider calls with BullMQ + Redis for reliability.",
    ],
    results: [
      "One unified API across providers with multi-provider routing.",
      "Usage-based billing built in, self-hosted with full control.",
    ],
    stack: ["Express", "Drizzle ORM", "PostgreSQL", "Redis", "BullMQ", "Turborepo"],
    tags: ["backend", "infrastructure"],
    arch: [
      { id: "client", label: "Client", kind: "edge" },
      { id: "gateway", label: "Gateway API", kind: "core" },
      { id: "router", label: "Provider Router", kind: "core" },
      { id: "queue", label: "BullMQ", kind: "data" },
      { id: "db", label: "Postgres (Drizzle)", kind: "data" },
      { id: "providers", label: "LLM Providers", kind: "ai" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/aizen2006/OpenRouter" }],
  },
  {
    slug: "marketsage",
    name: "MarketSage",
    tagline: "A multi-agent finance assistant for a new generation.",
    status: "live",
    role: "Full stack + AI",
    problem:
      "Retail investors drown in scattered data and slow, shallow research. They need finance answers that are fast, deep, and actually grounded in real market data.",
    solution:
      "Multi-agent financial research system — quick analysis, deep research memos, and streaming chat. Built with ElysiaJS, Next.js, OpenAI Agents SDK, Qdrant, and PostgreSQL.",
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
    links: [
      { label: "GitHub", href: "https://github.com/aizen2006/MarketSage" },
    ],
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
      "A personalized email-writing AI agent that helps you write good emails, remembers your writing taste, and drafts replies, follow-ups, and cold emails directly through Gmail (Gmail OAuth 2.0) in one click.",
    challenges: [
      "Captured and applied each user's writing style so drafts sound authentically theirs.",
      "Built the whole flow as a browser-native extension with Plasmo for one-click send.",
      "Ran agentic drafting against Gmail context via OAuth 2.0 without leaving the inbox.",
    ],
    results: [
      "Reduced email drafting to a single click with style-matched output.",
      "Fully automated reply, follow-up, and cold-email workflows in Gmail.",
    ],
    stack: ["Plasmo", "React", "Elysia.js", "AI Agent SDK", "Gmail OAuth 2.0"],
    tags: ["ai", "automation", "full-stack"],
    arch: [
      { id: "gmail", label: "Gmail", kind: "edge" },
      { id: "ext", label: "Extension", kind: "core" },
      { id: "style", label: "Style Model", kind: "ai" },
      { id: "agent", label: "Drafting Agent", kind: "ai" },
      { id: "send", label: "One-click Send", kind: "edge" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/aizen2006/mailformee" },
    ],
  },
];
