"use client";

import { motion } from "framer-motion";
import { getDailyCuteLine } from "@/lib/progress";

export default function CuteLineCard({
  date,
  cuteLines
}: {
  date: string;
  cuteLines: string[];
}) {
  const line = getDailyCuteLine(date, cuteLines);

  return (
    <motion.div
      className="rounded-3xl border border-border/70 bg-surface/80 p-6 shadow-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-muted">Today&apos;s Note</p>
      <p className="mt-4 font-script text-2xl text-ink">
        <span className="typewriter">{line}</span>
      </p>
    </motion.div>
  );
}
