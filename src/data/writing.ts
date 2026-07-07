// Writing — placeholder posts. Swap for real articles later.

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readingTime: string;
  href: string;
};

export const posts: Post[] = [
  {
    slug: "invisible-systems",
    title: "The Best Systems Are Invisible",
    description:
      "Why the backend you never notice is the one doing its job — and how to design for disappearance.",
    category: "Engineering",
    date: "May 28, 2026",
    readingTime: "6 min",
    href: "#",
  },
  {
    slug: "agents-beyond-chat",
    title: "Agents Beyond the Chatbox",
    description:
      "Tool-calling, memory and orchestration — building AI that acts instead of just answering.",
    category: "AI",
    date: "Apr 12, 2026",
    readingTime: "8 min",
    href: "#",
  },
  {
    slug: "shipping-as-a-habit",
    title: "Shipping Is a Habit, Not an Event",
    description:
      "Small deploys, tight loops, and the developer experience that makes momentum compound.",
    category: "Craft",
    date: "Mar 03, 2026",
    readingTime: "5 min",
    href: "#",
  },
];
