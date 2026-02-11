"use client";

import { motion } from "framer-motion";
import type { DailyLogEntry } from "@/data/progressData";

export default function DiaryTimeline({ entries }: { entries?: DailyLogEntry[] }) {
  if (!entries || entries.length === 0) {
    return (
      <div className="rounded-3xl border border-border/60 bg-surface/70 p-10 text-center text-muted shadow-card">
        New pages will appear here.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {entries.map((entry, index) => (
        <motion.div
          key={`${entry.date}-${index}`}
          className="rounded-3xl border border-border/60 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02))] p-6 shadow-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">{entry.date}</p>
            <span className="rounded-full bg-accent/20 px-3 py-1 text-xs text-ink">
              {entry.solved} solved
            </span>
          </div>
          {entry.note && <p className="mt-4 text-lg text-ink">{entry.note}</p>}
        </motion.div>
      ))}
    </div>
  );
}
