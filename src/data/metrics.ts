// Headline counters. Résumé-derived — real facts, not invented numbers.

export type Metric = {
  key: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export const metrics: Metric[] = [
  { key: "lighthouse", label: "Lighthouse score", value: 95, suffix: "+" },
  { key: "dau", label: "Daily active users", value: 50, suffix: "+" },
  { key: "arr", label: "ARR uplift driven", value: 15, suffix: "%" },
  { key: "ai", label: "Shipped AI products", value: 3, suffix: "" },
];
