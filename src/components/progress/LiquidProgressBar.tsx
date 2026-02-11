"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function LiquidProgressBar({ value }: { value: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative h-4 w-full overflow-hidden rounded-full bg-white/10">
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-accentSoft shadow-glow"
        initial={{ width: "0%" }}
        animate={{ width: `${Math.round(value * 100)}%` }}
        transition={reduceMotion ? { duration: 0 } : { duration: 1, ease: "easeOut" }}
      />
      <motion.div
        className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-white/20"
        animate={reduceMotion ? {} : { x: ["-30%", "130%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
