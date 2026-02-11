import type { ProgressData } from "@data/progressData";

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
  { id: "bronze" as const, name: "Bronze", minDays: 2 },
  { id: "silver" as const, name: "Silver", minDays: 4 },
  { id: "gold" as const, name: "Gold", minDays: 7 },
  { id: "diamond" as const, name: "Diamond", minDays: 15 },
  { id: "legend" as const, name: "Legend", minDays: 30 }
];

export function getCrownTier(streakDays: number) {
  const tier = [...crownTiers]
    .reverse()
    .find((item) => streakDays >= item.minDays) ?? crownTiers[0];
  return tier;
}

export function getDailyCuteLine(date: string, cuteLines: string[]) {
  if (!cuteLines.length) return "";
  const parts = date.split("-").map((part) => Number(part.trim()));
  if (parts.length !== 3 || parts.some((value) => !Number.isFinite(value))) return "";
  let year = 0;
  let month = 0;
  let day = 0;
  if (String(parts[0]).length === 4) {
    [year, month, day] = parts;
  } else {
    [month, day, year] = parts;
  }
  const dateUtc = new Date(Date.UTC(year, month - 1, day));
  const start = new Date(Date.UTC(year, 0, 0));
  const diffDays = Math.floor((dateUtc.getTime() - start.getTime()) / 86400000);
  const index = Math.abs(diffDays) % cuteLines.length;
  return cuteLines[index];
}
