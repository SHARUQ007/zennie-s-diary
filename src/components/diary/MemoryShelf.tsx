"use client";

import { motion } from "framer-motion";
import { milestoneThresholds } from "@/lib/progress";
import { useMilestonesContext } from "@/lib/milestones";

export default function MemoryShelf() {
  const { unlocked } = useMilestonesContext();

  return (
    <div className="rounded-3xl border border-border/60 bg-surface/70 p-6 shadow-card">
      <div className="label-row">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 text-muted"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
        <span className="label">Memory Shelf</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {milestoneThresholds.map((milestone) => {
          const isUnlocked = unlocked.includes(milestone.id);
          return (
            <motion.div
              key={milestone.id}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border/60 bg-white/5 p-4 text-center"
              animate={{ opacity: isUnlocked ? 1 : 0.4 }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border/60 bg-white/5">
                {isUnlocked ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-ink"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.4-4.9-2.6-4.9 2.6.9-5.4-4-3.9 5.5-.8L12 3Z" />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-muted"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="5" y="10" width="14" height="10" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                )}
              </div>
              <span className="badge">{Math.round(milestone.pct * 100)}%</span>
              <p className="text-xs text-ink">{milestone.name}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
