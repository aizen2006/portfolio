// AI Showcase — "Building AI beyond chatbots". Each card opens a mini
// line-art flow demonstrating the concept.

export type AICard = {
  key: string;
  title: string;
  blurb: string;
  flow: string[]; // the mini animation steps
};

export const aiCards: AICard[] = [
  {
    key: "agents",
    title: "Agents",
    blurb: "Goal-driven loops that plan, call tools, and act — not just reply.",
    flow: ["Goal", "Plan", "Act", "Observe", "Repeat"],
  },
  {
    key: "rag",
    title: "RAG",
    blurb: "Ground answers in your own data with retrieval before generation.",
    flow: ["Query", "Embed", "Retrieve", "Augment", "Answer"],
  },
  {
    key: "tools",
    title: "Tool Calling",
    blurb: "Let the model reach real systems through typed, callable tools.",
    flow: ["User", "Agent", "Weather API", "Response"],
  },
  {
    key: "streaming",
    title: "Streaming",
    blurb: "Token-by-token output so long runs feel instant.",
    flow: ["Model", "Tokens", "Stream", "UI"],
  },
  {
    key: "memory",
    title: "Memory",
    blurb: "Persistent context so agents remember across turns and sessions.",
    flow: ["Turn", "Store", "Recall", "Context"],
  },
  {
    key: "vector",
    title: "Vector Search",
    blurb: "Semantic retrieval over embeddings with Pinecone and Qdrant.",
    flow: ["Text", "Embed", "Index", "kNN", "Match"],
  },
  {
    key: "prompt",
    title: "Prompt Engineering",
    blurb: "Structured prompts + evals so quality is measured, not guessed.",
    flow: ["Draft", "Constrain", "Eval", "Refine"],
  },
  {
    key: "mcp",
    title: "MCP",
    blurb: "Model Context Protocol to expose tools and data to any client.",
    flow: ["Client", "MCP Server", "Tools", "Data"],
  },
];
