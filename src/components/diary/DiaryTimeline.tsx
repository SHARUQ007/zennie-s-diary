"use client";

import { motion } from "framer-motion";
import type { DailyLogEntry } from "@data/progressData";

function formatDisplayDate(value: string) {
  const parts = value.split("-").map((part) => part.trim());
  if (parts.length !== 3) return value;
  let year = 0;
  let month = 0;
  let day = 0;
  if (parts[0].length === 4) {
    year = Number(parts[0]);
    month = Number(parts[1]);
    day = Number(parts[2]);
  } else {
    day = Number(parts[0]);
    month = Number(parts[1]);
    year = Number(parts[2]);
  }
  if (![year, month, day].every((num) => Number.isFinite(num))) return value;
  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${mm}-${dd}-${year}`;
}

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
                <path d="M4 6h16" />
                <path d="M7 3v6" />
                <path d="M17 3v6" />
                <rect x="4" y="6" width="16" height="14" rx="2" />
              </svg>
              <span className="label">{formatDisplayDate(entry.date)}</span>
            </div>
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
