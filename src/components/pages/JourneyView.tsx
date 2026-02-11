"use client";

import type { ProgressData } from "@/data/progressData";
import { getOverallPct, milestoneThresholds } from "@/lib/progress";
import LiquidProgressBar from "@/components/progress/LiquidProgressBar";
import SubjectCard from "@/components/cards/SubjectCard";
import MilestonesGrid from "@/components/gamification/MilestonesGrid";
import { motion } from "framer-motion";

export default function JourneyView({ data }: { data: ProgressData }) {
  const overallPct = getOverallPct(data);
  const sortedSubjects = [...data.subjects].sort(
    (a, b) => b.target - b.solved - (a.target - a.solved)
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 md:px-8">
      <section className="rounded-3xl border border-border/60 bg-surface/80 p-6 shadow-card">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Overall Progress</p>
            <h2 className="mt-3 text-2xl font-semibold text-ink">
              {data.solvedTotal} / {data.targetTotalQuestions} solved
            </h2>
          </div>
          <span className="rounded-full bg-accent/20 px-4 py-2 text-sm text-ink">
            {Math.round(overallPct * 100)}%
          </span>
        </div>
        <div className="mt-6">
          <LiquidProgressBar value={overallPct} />
          <div className="mt-4 flex justify-between text-[10px] uppercase tracking-[0.3em] text-muted">
            {milestoneThresholds.map((milestone) => {
              const active = overallPct >= milestone.pct;
              return (
                <motion.span
                  key={milestone.id}
                  animate={{ opacity: active ? 1 : 0.4 }}
                  className="text-center"
                >
                  {Math.round(milestone.pct * 100)}%
                </motion.span>
              );
            })}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Subjects</p>
          <p className="text-xs text-muted">Sorted by remaining questions</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {sortedSubjects.map((subject) => (
            <SubjectCard key={subject.name} subject={subject} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">Milestones</p>
        <MilestonesGrid />
      </section>
    </div>
  );
}
