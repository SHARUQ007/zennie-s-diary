"use client";

import { useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { ProgressData, Mood } from "@/data/progressData";
import { getTodayPct } from "@/lib/progress";
import ProgressRing from "@/components/progress/ProgressRing";
import CrownBadge from "@/components/gamification/CrownBadge";
import CuteLineCard from "@/components/gamification/CuteLineCard";
import LetterCard from "@/components/cards/LetterCard";

const moodConfig: Record<Mood, { label: string; icon: string; color: string }> = {
  calm: { label: "Calm", icon: "🌙", color: "rgba(120,180,255,0.7)" },
  stressed: { label: "Stressed", icon: "⚡", color: "rgba(255,120,160,0.7)" },
  confident: { label: "Confident", icon: "✨", color: "rgba(120,255,200,0.7)" },
  tired: { label: "Tired", icon: "☕", color: "rgba(255,200,120,0.7)" },
  excited: { label: "Excited", icon: "🎉", color: "rgba(180,120,255,0.7)" }
};

export default function HomeView({ data }: { data: ProgressData }) {
  const reduceMotion = useReducedMotion();
  const todayPct = getTodayPct(data);
  const isComplete = data.solvedToday >= data.targetToday && data.targetToday > 0;

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, index) => ({
        id: index,
        x: Math.random() * 200 - 100,
        delay: Math.random() * 0.3
      })),
    []
  );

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
          A little progress, a lot of heart.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-border/60 bg-surface/80 p-6 shadow-card"
          animate={isComplete && !reduceMotion ? { scale: [1, 1.02, 1] } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">Today&apos;s Mission</p>
              <h2 className="mt-3 text-2xl font-semibold text-ink">
                Solved {data.solvedToday} / {data.targetToday}
              </h2>
              <p className="mt-2 text-sm text-muted">
                Keep the rhythm steady — you&apos;re already glowing.
              </p>
            </div>
            <ProgressRing value={todayPct} />
          </div>

          {isComplete && (
            <motion.div
              className="absolute right-6 top-6 rounded-full bg-accent/20 px-4 py-2 text-xs uppercase tracking-[0.3em] text-ink"
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.5 }}
            >
              Completed
            </motion.div>
          )}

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
                    className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-accent"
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
        </motion.div>

        <div className="rounded-3xl border border-border/60 bg-surface/70 p-6 shadow-card">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Mood</p>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-ink">{moodConfig[data.mood].label}</p>
              <p className="text-xs text-muted">Let this guide your pace today.</p>
            </div>
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{ background: moodConfig[data.mood].color }}
            >
              <span className="text-2xl">{moodConfig[data.mood].icon}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border/60 bg-surface/70 p-6 shadow-card">
          <CrownBadge streakDays={data.streakDays} />
        </div>
        <CuteLineCard date={data.date} cuteLines={data.cuteLines} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <LetterCard message={data.messageFromSharuq} />
        <div className="rounded-3xl border border-border/60 bg-surface/70 p-6 shadow-card">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Daily Focus</p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>Warm-up set in the easiest topic first.</li>
            <li>Two timed sets, steady breathing.</li>
            <li>Gentle review before closing.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
