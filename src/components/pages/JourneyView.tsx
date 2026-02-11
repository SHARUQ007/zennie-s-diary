"use client";

import type { ProgressData } from "@data/progressData";
import { getOverallPct } from "@/lib/progress";
import LiquidProgressBar from "@/components/progress/LiquidProgressBar";
import SubjectCard from "@/components/cards/SubjectCard";

export default function JourneyView({ data }: { data: ProgressData }) {
  const overallPct = getOverallPct(data);
  const sortedSubjects = [...data.subjects].sort(
    (a, b) => b.target - b.solved - (a.target - a.solved)
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 md:px-8">
      <section className="order-2 grid gap-4 md:order-1 md:grid-cols-3">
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
              <path d="M7 18V9" />
              <path d="M12 18V6" />
              <path d="M17 18v-4" />
            </svg>
            <span className="label">Total Solved</span>
          </div>
          <p className="mt-4 text-2xl font-semibold text-ink">{data.solvedTotal}</p>
          <p className="mt-2 text-sm text-muted">Questions completed so far</p>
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
              <path d="M12 6v12" />
              <path d="M6 12h12" />
              <circle cx="12" cy="12" r="9" />
            </svg>
            <span className="label">Overall Pace</span>
          </div>
          <p className="mt-4 text-2xl font-semibold text-ink">
            {Math.round(overallPct * 100)}%
          </p>
          <p className="mt-2 text-sm text-muted">Progress across all targets</p>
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
            <span className="label">Active Subjects</span>
          </div>
          <p className="mt-4 text-2xl font-semibold text-ink">{data.subjects.length}</p>
          <p className="mt-2 text-sm text-muted">Subjects in the journey</p>
        </div>
      </section>

      <section className="order-1 rounded-3xl border border-border/60 bg-surface/80 p-6 shadow-card md:order-2">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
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
                <path d="M4 18h16" />
                <path d="M7 18V9" />
                <path d="M12 18V6" />
                <path d="M17 18v-4" />
              </svg>
              <span className="label">Overall Progress</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-ink">
              {data.solvedTotal} solved
            </h2>
          </div>
          <span className="badge">{Math.round(overallPct * 100)}%</span>
        </div>
        <div className="mt-6">
          <LiquidProgressBar value={overallPct} />
        </div>
      </section>

      <section className="order-3 space-y-4">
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
              <path d="M5 4h14v16H5z" />
              <path d="M8 8h8" />
              <path d="M8 12h8" />
            </svg>
            <span className="label">Subjects</span>
          </div>
          <span className="badge">Sorted by remaining</span>
        </div>
        <div className="grid gap-4">
          {sortedSubjects.map((subject) => (
            <div
              key={subject.name}
              className="rounded-3xl border border-border/60 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_55%)] p-5 shadow-card"
            >
              <div className="flex items-start justify-between gap-4">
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
                  <span className="label">{subject.name}</span>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="text-3xl font-semibold text-ink">{subject.solved}</p>
                  <p className="text-sm text-muted">questions solved</p>
                </div>
                <div className="flex flex-col items-end gap-2 text-sm text-muted">
                  <span className="badge">Target {subject.target}</span>
                  <span>
                    {Math.max(0, subject.target - subject.solved)} remaining
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
