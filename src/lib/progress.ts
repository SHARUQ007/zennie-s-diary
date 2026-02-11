import type { ProgressData } from "@/data/progressData";

export const milestoneThresholds = [
  { id: "spark-start", name: "Spark Start", pct: 0.1, effect: "Sparkles" },
  { id: "petal-drift", name: "Petal Drift", pct: 0.25, effect: "Petals" },
  { id: "aurora-sky", name: "Aurora Sky", pct: 0.5, effect: "Aurora" },
  { id: "golden-hour", name: "Golden Hour", pct: 0.75, effect: "Golden Rays" },
  { id: "grand-finale", name: "Grand Finale", pct: 1, effect: "Fireworks" }
];

export function getOverallPct(data: ProgressData) {
  if (data.targetTotalQuestions <= 0) return 0;
  return Math.min(1, data.solvedTotal / data.targetTotalQuestions);
}

export function getTodayPct(data: ProgressData) {
  if (data.targetToday <= 0) return 0;
  return Math.min(1, data.solvedToday / data.targetToday);
}

export type CrownTierId = "bronze" | "silver" | "gold" | "diamond" | "legend";

const crownTiers = [
  { id: "bronze" as const, name: "Bronze", minDays: 3 },
  { id: "silver" as const, name: "Silver", minDays: 7 },
  { id: "gold" as const, name: "Gold", minDays: 14 },
  { id: "diamond" as const, name: "Diamond", minDays: 30 },
  { id: "legend" as const, name: "Legend", minDays: 60 }
];

export function getCrownTier(streakDays: number) {
  const tier = [...crownTiers]
    .reverse()
    .find((item) => streakDays >= item.minDays) ?? crownTiers[0];
  return tier;
}

export function getDailyCuteLine(date: string, cuteLines: string[]) {
  if (!cuteLines.length) return "";
  const [year, month, day] = date.split("-").map(Number);
  const dateUtc = new Date(Date.UTC(year, month - 1, day));
  const start = new Date(Date.UTC(year, 0, 0));
  const diffDays = Math.floor((dateUtc.getTime() - start.getTime()) / 86400000);
  const index = Math.abs(diffDays) % cuteLines.length;
  return cuteLines[index];
}
