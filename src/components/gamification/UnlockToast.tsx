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
          className="fixed top-24 right-6 z-50 w-72 rounded-2xl border border-border/60 bg-surface/95 p-4 text-sm text-ink shadow-card backdrop-blur-md max-sm:left-1/2 max-sm:right-auto max-sm:w-[calc(100%-3rem)] max-sm:-translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-[11px] font-semibold text-muted/80">Unlocked</p>
          <p className="mt-2 text-lg font-semibold">{active.name}</p>
          <p className="text-xs text-muted">{active.effect} now active.</p>
          <button
            onClick={acknowledge}
            className="mt-3 rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-ink"
          >
            Nice
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
