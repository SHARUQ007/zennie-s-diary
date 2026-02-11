"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { ProgressData } from "@data/progressData";
import { getOverallPct, getTodayPct } from "@/lib/progress";
import ProgressRing from "@/components/progress/ProgressRing";
import CrownBadge from "@/components/gamification/CrownBadge";
import LetterCard from "@/components/cards/LetterCard";
import { useLocalStorage } from "@/lib/useLocalStorage";

export default function HomeView({ data }: { data: ProgressData }) {
  const reduceMotion = useReducedMotion();
  const todayPct = getTodayPct(data);
  const overallPct = getOverallPct(data);
  const isComplete = data.solvedToday >= data.targetToday && data.targetToday > 0;

  const [confettiPieces, setConfettiPieces] = useState<
    Array<{ id: number; x: number; delay: number }>
  >([]);
  const [celebrationPieces, setCelebrationPieces] = useState<
    Array<{ id: number; x: number; delay: number }>
  >([]);
  const [showStreakInfo, setShowStreakInfo] = useState(false);
  const celebrationKey = `zennie-celebrations-${data.date}`;
  const [celebrationCount, setCelebrationCount] = useLocalStorage<number>(
    celebrationKey,
    0
  );

  useEffect(() => {
    setConfettiPieces(
      Array.from({ length: 14 }).map((_, index) => ({
        id: index,
        x: Math.random() * 200 - 100,
        delay: Math.random() * 0.3
      }))
    );
  }, []);

  const triggerCelebration = () => {
    if (celebrationCount >= 2) return;
    setCelebrationCount(celebrationCount + 1);
    setCelebrationPieces(
      Array.from({ length: 18 }).map((_, index) => ({
        id: index,
        x: Math.random() * 220 - 110,
        delay: Math.random() * 0.25
      }))
    );
    setTimeout(() => setCelebrationPieces([]), 900);
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 md:px-8">
      <section className="space-y-4">
        <motion.h1
          className="text-4xl font-semibold text-ink md:text-5xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Zennie&apos;s Diary
        </motion.h1>
        <p className="max-w-xl text-base text-muted">
          Zennie, every question you touch moves the story forward.
        </p>
      </section>

      <section className="grid gap-6">
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-border/60 bg-surface/80 p-6 pt-10 shadow-card sm:pt-6"
          style={{
            boxShadow: isComplete
              ? "0 18px 60px -30px rgba(0,0,0,0.6), 0 0 60px -10px var(--mood)"
              : "0 18px 50px -30px rgba(0,0,0,0.55), 0 0 36px -18px var(--mood)"
          }}
          animate={isComplete && !reduceMotion ? { scale: [1, 1.02, 1] } : {}}
          transition={{ duration: 0.6 }}
        >
          {isComplete && (
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_60%)]" />
              <div
                className="absolute inset-0 opacity-70"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(255,255,255,0.08), transparent 45%, rgba(255,255,255,0.16))"
                }}
              />
            </div>
          )}
          {isComplete && (
            <motion.div
              className="pointer-events-none static mb-2 flex items-center justify-start sm:absolute sm:right-6 sm:top-6 sm:mb-0"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)]" />
              <motion.div
                className="absolute inset-0 rounded-full opacity-60"
                animate={reduceMotion ? {} : { x: ["-30%", "30%", "-30%"] }}
                transition={{ duration: 6, repeat: Infinity }}
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)"
                }}
              />
              <div className="relative flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[11px] font-semibold text-ink backdrop-blur sm:px-5">
                <span className="h-2 w-2 rounded-full bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
                Mission Complete
              </div>
            </motion.div>
          )}
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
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
                  <path d="M4 12h16" />
                  <path d="M12 4v16" />
                </svg>
                <span className="label">Today&apos;s Mission</span>
              </div>
              <h2 className="mt-3 text-2xl font-semibold text-ink">
                Solved {data.solvedToday} / {data.targetToday}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="badge">Target set</span>
                <span className="badge">Focus steady</span>
              </div>
              <div className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-2">
                <div className="rounded-2xl border border-border/60 bg-white/5 px-4 py-3">
                  <p className="label">Overall Pace</p>
                  <p className="mt-2 text-lg font-semibold text-ink">
                    {data.targetTotalQuestions > 0
                      ? `${Math.round(overallPct * 100)}%`
                      : "0%"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={triggerCelebration}
                  className="group rounded-2xl border border-border/60 bg-white/5 px-4 py-3 text-left transition hover:border-white/30"
                >
                  <div className="flex items-center justify-between">
                    <p className="label">Streak</p>
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(event) => {
                        event.stopPropagation();
                        setShowStreakInfo(true);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setShowStreakInfo(true);
                        }
                      }}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-border/60 text-[10px] text-muted transition hover:text-ink"
                      aria-label="Streak info"
                    >
                      i
                    </span>
                  </div>
                  <p className="mt-2 text-lg font-semibold text-ink">
                    {data.streakDays} days
                  </p>
                </button>
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <ProgressRing value={todayPct} />
            </div>
          </div>

          <AnimatePresence>
            {isComplete && !reduceMotion && (
              <motion.div
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {confettiPieces.map((piece) => (
                  <motion.span
                    key={piece.id}
                    className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full"
                    style={{ backgroundColor: "var(--mood)" }}
                    initial={{ x: 0, y: 0, opacity: 0 }}
                    animate={{
                      x: piece.x,
                      y: -120 - piece.id * 6,
                      opacity: [0, 1, 0]
                    }}
                    transition={{ duration: 0.8, delay: piece.delay }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {celebrationPieces.length > 0 && !reduceMotion && (
              <motion.div
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {celebrationPieces.map((piece) => (
                  <motion.span
                    key={`celebrate-${piece.id}`}
                    className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                    initial={{ x: 0, y: 0, opacity: 0 }}
                    animate={{
                      x: piece.x,
                      y: -140 - piece.id * 5,
                      opacity: [0, 1, 0]
                    }}
                    transition={{ duration: 0.9, delay: piece.delay }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border/60 bg-surface/70 p-6 shadow-card">
          <CrownBadge streakDays={data.streakDays} />
        </div>
        <button
          type="button"
          onClick={triggerCelebration}
          className="rounded-3xl border border-border/60 bg-surface/70 p-6 text-left shadow-card transition hover:border-white/30"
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
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4l3 2" />
              </svg>
              <span className="label">Today&apos;s Targets</span>
            </div>
            <span className="badge">
              {data.solvedToday} / {data.targetToday}
            </span>
          </div>
          <div className="mt-4 space-y-3 text-sm text-muted">
            {data.todaySubjects && data.todaySubjects.length ? (
              data.todaySubjects.map((subject) => (
                <div key={subject.name} className="flex items-center justify-between">
                  <span className="text-ink">{subject.name}</span>
                  <span className="badge">
                    {subject.solved} / {subject.target}
                  </span>
                </div>
              ))
            ) : (
              <p>No subjects set for today.</p>
            )}
          </div>
        </button>
      </section>

      <section>
        <LetterCard message={data.messageFromSharuq} />
      </section>

      <AnimatePresence>
        {showStreakInfo && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-md rounded-3xl border border-white/20 bg-surface/98 p-6 text-left shadow-card"
              initial={{ scale: 0.96, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="label">Streaks</span>
                  <h3 className="mt-2 text-xl font-semibold text-ink">
                    How streaks work
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowStreakInfo(false)}
                  className="rounded-full border border-border/60 px-3 py-1 text-xs font-semibold text-muted hover:text-ink"
                >
                  Close
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm text-muted">
                <p>Streaks grow with consecutive days of progress.</p>
                <div className="space-y-2 rounded-2xl border border-border/60 bg-white/5 p-4 text-xs font-semibold text-muted/80">
                  <div className="flex items-center justify-between">
                    <span>Bronze</span>
                    <span>2 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Silver</span>
                    <span>4 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Gold</span>
                    <span>7 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Diamond</span>
                    <span>15 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Legend</span>
                    <span>30 days</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
