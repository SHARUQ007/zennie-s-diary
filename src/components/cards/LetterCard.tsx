"use client";

import { motion } from "framer-motion";

export default function LetterCard({ message }: { message: string }) {
  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-border/70 bg-surface/80 p-6 shadow-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div className="absolute -top-12 right-6 h-24 w-24 rounded-full bg-accent/20 blur-2xl" />
      <motion.div
        className="absolute left-0 top-0 h-full w-full"
        initial={{ rotateX: 0 }}
        animate={{ rotateX: [-6, 0] }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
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
          <path d="M4 6h16v12H4z" />
          <path d="m4 6 8 6 8-6" />
        </svg>
        <span className="label">Message from Sharuq</span>
      </div>
      <p className="mt-4 text-lg leading-relaxed text-ink">{message}</p>
    </motion.div>
  );
}
