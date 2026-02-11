"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function ProgressRing({ value }: { value: number }) {
  const size = 160;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - value * circumference;
  const reduceMotion = useReducedMotion();
  const isComplete = value >= 0.999;

  return (
    <div className="relative flex h-44 w-44 items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          stroke="rgba(255,255,255,0.12)"
          fill="transparent"
          strokeWidth={stroke}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <motion.circle
          stroke="var(--mood)"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          initial={false}
          animate={reduceMotion ? {} : { strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-7 rounded-full border border-white/10 bg-black/10" />
      <div className="absolute flex flex-col items-center text-center">
        <span className="text-[10px] font-semibold text-muted/80">
          {isComplete ? "Complete" : "Today"}
        </span>
        <span className="mt-1 text-3xl font-semibold text-ink">
          {Math.round(value * 100)}%
        </span>
      </div>
    </div>
  );
}
