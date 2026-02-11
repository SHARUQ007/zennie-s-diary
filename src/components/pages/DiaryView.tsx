"use client";

import type { ProgressData } from "@data/progressData";
import DiaryTimeline from "@/components/diary/DiaryTimeline";

export default function DiaryView({ data }: { data: ProgressData }) {
  const totalEntries = data.dailyLog?.length ?? 0;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 md:px-8">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-border/60 bg-surface/80 p-5 shadow-card">
          <div className="label-row">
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
              <path d="M4 6h16" />
              <path d="M7 3v6" />
              <path d="M17 3v6" />
              <rect x="4" y="6" width="16" height="14" rx="2" />
            </svg>
            <span className="label">Latest Entry</span>
          </div>
          <p className="mt-4 text-xl font-semibold text-ink">{data.date}</p>
          <p className="mt-2 text-sm text-muted">Most recent reflection</p>
        </div>
        <div className="rounded-3xl border border-border/60 bg-surface/80 p-5 shadow-card">
          <div className="label-row">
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
              <path d="M5 4h14v16H5z" />
              <path d="M8 8h8" />
              <path d="M8 12h8" />
            </svg>
            <span className="label">Days Logged</span>
          </div>
          <p className="mt-4 text-xl font-semibold text-ink">{totalEntries}</p>
          <p className="mt-2 text-sm text-muted">Entries captured so far</p>
        </div>
        <div className="rounded-3xl border border-border/60 bg-surface/80 p-5 shadow-card">
          <div className="label-row">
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
              <path d="M4 18h16" />
              <path d="M6 18l2-8 4 4 4-4 2 8" />
            </svg>
            <span className="label">Current Streak</span>
          </div>
          <p className="mt-4 text-xl font-semibold text-ink">{data.streakDays} days</p>
          <p className="mt-2 text-sm text-muted">Keep the rhythm alive</p>
        </div>
      </section>

      <section className="space-y-4">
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
          <span className="label">Diary Timeline</span>
        </div>
        <DiaryTimeline entries={data.dailyLog} />
      </section>

    </div>
  );
}
