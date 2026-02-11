"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getCrownTier } from "@/lib/progress";
import { useCrownUpgrade } from "@/lib/useCrownUpgrade";

function getTierGradient(tierId: string) {
  switch (tierId) {
    case "silver":
      return "linear-gradient(135deg, #e0e6f0, #8aa3c5)";
    case "gold":
      return "linear-gradient(135deg, #f8d071, #ffb547)";
    case "diamond":
      return "linear-gradient(135deg, #b5f6ff, #6cd3ff)";
    case "legend":
      return "linear-gradient(135deg, #f7a7ff, #7c5cff)";
    default:
      return "linear-gradient(135deg, #d19263, #b6713f)";
  }
}

export default function CrownBadge({ streakDays }: { streakDays: number }) {
  const tier = getCrownTier(streakDays);
  const { isUpgrade, acknowledge } = useCrownUpgrade(tier.id);
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex items-center gap-4">
      <motion.div
        className="relative flex h-16 w-16 items-center justify-center rounded-3xl shadow-glow"
        style={{ background: getTierGradient(tier.id) }}
        animate={reduceMotion ? {} : { y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        title={`Earned for ${streakDays}-day streak`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-8 w-8 text-white/90"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8l4 4 5-7 5 7 4-4v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" />
          <path d="M5 18h14" />
        </svg>
        {isUpgrade && (
          <motion.span
            className="absolute inset-0 rounded-3xl"
            initial={{ scale: 0.6, opacity: 0.2 }}
            animate={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            onAnimationComplete={acknowledge}
            style={{ border: "1px solid rgba(255,255,255,0.6)" }}
          />
        )}
      </motion.div>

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
            <path d="M6 18l2-8 4 4 4-4 2 8" />
          </svg>
          <span className="label">Crown Tier</span>
        </div>
        <p className="text-lg font-semibold text-ink">
          {tier.name} · {streakDays} days
        </p>
        <p className="text-xs text-muted">Earned for {streakDays}-day streak</p>
      </div>

      {isUpgrade && (
        <motion.div
          className="absolute -top-6 right-0 rounded-full bg-accent/40 px-4 py-2 text-xs font-semibold text-ink"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Coronation!
        </motion.div>
      )}
    </div>
  );
}
