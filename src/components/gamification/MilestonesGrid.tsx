"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { milestoneThresholds } from "@/lib/progress";
import { useMilestonesContext } from "@/lib/milestones";
import Modal from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

export default function MilestonesGrid() {
  const { unlocked, newlyUnlocked } = useMilestonesContext();
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = milestoneThresholds.find((item) => item.id === activeId);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {milestoneThresholds.map((milestone) => {
          const isUnlocked = unlocked.includes(milestone.id);
          const isNew = newlyUnlocked.includes(milestone.id);
          return (
            <motion.button
              key={milestone.id}
              onClick={() => setActiveId(milestone.id)}
              className={cn(
                "relative flex items-center justify-between rounded-2xl border border-border/60 bg-surface/70 px-5 py-4 text-left transition",
                isUnlocked ? "text-ink" : "text-muted"
              )}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-muted">
                  {Math.round(milestone.pct * 100)}%
                </p>
                <p className="text-lg font-semibold">{milestone.name}</p>
                <p className="text-xs text-muted">{milestone.effect}</p>
              </div>
              <div
                className={cn(
                  "h-10 w-10 rounded-xl border",
                  isUnlocked
                    ? "border-accent/70 bg-accent/20"
                    : "border-border/60 bg-white/5"
                )}
              />
              {isNew && (
                <motion.span
                  className="absolute -top-2 right-3 rounded-full bg-accent/70 px-3 py-1 text-xs font-semibold text-ink"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  New
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      <Modal isOpen={!!active} onClose={() => setActiveId(null)}>
        {active && (
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Milestone</p>
            <h3 className="text-2xl font-semibold text-ink">{active.name}</h3>
            <p className="text-sm text-muted">
              Unlocks at {Math.round(active.pct * 100)}% overall progress.
            </p>
            <div className="rounded-2xl border border-border/60 bg-black/30 p-6 text-sm text-muted">
              Effect preview: {active.effect}
            </div>
            <button
              onClick={() => setActiveId(null)}
              className="rounded-full bg-accent/20 px-5 py-2 text-xs uppercase tracking-[0.2em] text-ink"
            >
              Close
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
