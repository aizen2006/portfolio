// Tech stack, with real brand icons where Simple Icons has them and a
// sensible generic glyph (Tabler icons) where it doesn't. Matches the
// résumé skills used elsewhere in the site (no invented items).

import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiRedis,
  SiGit,
  SiGithub,
  SiVercel,
  SiPostman,
  SiQdrant,
} from "react-icons/si";
import { TbSql, TbApi, TbStack2, TbBrain, TbDatabase, TbRobot } from "react-icons/tb";

export type StackCategory = "Languages" | "Frontend" | "Backend" | "AI" | "Tools";

export type StackItem = {
  name: string;
  icon: IconType;
  color: string; // brand hex, applied on hover only
  category: StackCategory;
};

export const CATEGORIES: readonly ("All" | StackCategory)[] = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "AI",
  "Tools",
];

export const stack: StackItem[] = [
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", category: "Languages" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: "Languages" },
  { name: "SQL", icon: TbSql, color: "#4479A1", category: "Languages" },

  { name: "React", icon: SiReact, color: "#61DAFB", category: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, color: "#6e6e6e", category: "Frontend" },
  { name: "TailwindCSS", icon: SiTailwindcss, color: "#06B6D4", category: "Frontend" },

  { name: "Node.js", icon: SiNodedotjs, color: "#339933", category: "Backend" },
  { name: "Express", icon: SiExpress, color: "#404d59", category: "Backend" },
  { name: "Elysia", icon: TbApi, color: "#8B5CF6", category: "Backend" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", category: "Backend" },
  { name: "Redis", icon: SiRedis, color: "#DC382D", category: "Backend" },
  { name: "BullMQ", icon: TbStack2, color: "#F43920", category: "Backend" },

  { name: "OpenAI SDK", icon: TbBrain, color: "#10A37F", category: "AI" },
  { name: "RAG", icon: TbStack2, color: "#6366F1", category: "AI" },
  { name: "Pinecone", icon: TbDatabase, color: "#1BA1E2", category: "AI" },
  { name: "Qdrant", icon: SiQdrant, color: "#DC244C", category: "AI" },
  { name: "AI Agents", icon: TbRobot, color: "#F59E0B", category: "AI" },

  { name: "Git", icon: SiGit, color: "#F05032", category: "Tools" },
  { name: "GitHub", icon: SiGithub, color: "#6e5494", category: "Tools" },
  { name: "Vercel", icon: SiVercel, color: "#666666", category: "Tools" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37", category: "Tools" },
];
