"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SubjectProgress } from "@/data/progressData";

export default function SubjectCard({ subject }: { subject: SubjectProgress }) {
  const reduceMotion = useReducedMotion();
  const pct = subject.target > 0 ? Math.min(1, subject.solved / subject.target) : 0;

  return (
    <motion.div
      className="rounded-2xl border border-border/60 bg-surface/70 p-5 shadow-soft"
      whileHover={{ y: -6, boxShadow: "0 20px 60px -40px rgba(0,0,0,0.55)" }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">{subject.name}</p>
          <p className="mt-2 text-lg font-semibold text-ink">
            {subject.solved} / {subject.target}
          </p>
        </div>
        <span className="rounded-full bg-accent/20 px-3 py-1 text-xs text-ink">
          {Math.round(pct * 100)}%
        </span>
      </div>
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accentSoft"
          initial={{ width: 0 }}
          animate={{ width: `${Math.round(pct * 100)}%` }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.8 }}
        />
      </div>
    </motion.div>
  );
}
