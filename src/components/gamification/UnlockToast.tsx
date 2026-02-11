"use client";

import { AnimatePresence, motion } from "framer-motion";
import { milestoneThresholds } from "@/lib/progress";
import { useMilestonesContext } from "@/lib/milestones";

export default function UnlockToast() {
  const { newlyUnlocked, acknowledge } = useMilestonesContext();
  const active = milestoneThresholds.find((item) => item.id === newlyUnlocked[0]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed bottom-6 right-6 z-50 w-72 rounded-2xl border border-border/60 bg-surface/90 p-4 text-sm text-ink shadow-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Unlocked</p>
          <p className="mt-2 text-lg font-semibold">{active.name}</p>
          <p className="text-xs text-muted">{active.effect} now active.</p>
          <button
            onClick={acknowledge}
            className="mt-3 rounded-full bg-accent/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-ink"
          >
            Nice
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
