"use client";

import { motion } from "framer-motion";
import { milestoneThresholds } from "@/lib/progress";
import { useMilestonesContext } from "@/lib/milestones";

export default function MemoryShelf() {
  const { unlocked } = useMilestonesContext();

  return (
    <div className="rounded-3xl border border-border/60 bg-surface/70 p-6 shadow-card">
      <p className="text-xs uppercase tracking-[0.3em] text-muted">Memory Shelf</p>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {milestoneThresholds.map((milestone) => {
          const isUnlocked = unlocked.includes(milestone.id);
          return (
            <motion.div
              key={milestone.id}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border/60 bg-white/5 p-4 text-center"
              animate={{ opacity: isUnlocked ? 1 : 0.4 }}
            >
              <div className="text-2xl">{isUnlocked ? "✨" : "🔒"}</div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                {Math.round(milestone.pct * 100)}%
              </p>
              <p className="text-xs text-ink">{milestone.name}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
