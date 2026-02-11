"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { useMilestonesContext } from "@/lib/milestones";
import type { Mood } from "@/data/progressData";

function ParticleCanvas({ variant }: { variant: "petal" | "dust" }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame = 0;
    const particles = Array.from({ length: 30 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: variant === "petal" ? 6 + Math.random() * 6 : 2 + Math.random() * 3,
      speed: variant === "petal" ? 0.4 + Math.random() * 0.6 : 0.2 + Math.random() * 0.3,
      drift: (Math.random() - 0.5) * 0.6
    }));

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y += p.speed;
        p.x += p.drift;
        if (p.y > canvas.height + 20) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 20) p.x = -10;
        if (p.x < -20) p.x = canvas.width + 10;
        ctx.beginPath();
        if (variant === "petal") {
          ctx.fillStyle = "rgba(255, 180, 210, 0.45)";
          ctx.ellipse(p.x, p.y, p.r, p.r * 0.6, Math.PI / 4, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = "rgba(255, 240, 210, 0.35)";
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      });
      animationFrame = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion, variant]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    />
  );
}

export default function AnimatedBackground({ mood }: { mood: Mood }) {
  const { themeId } = useTheme();
  const { unlocked } = useMilestonesContext();
  const reduceMotion = useReducedMotion();

  const showSpark = unlocked.includes("spark-start");
  const showPetal = unlocked.includes("petal-drift");
  const showAurora = unlocked.includes("aurora-sky");
  const showGolden = unlocked.includes("golden-hour");
  const showFinale = unlocked.includes("grand-finale");

  const moodGlow =
    mood === "calm"
      ? "rgba(120, 180, 255, 0.35)"
      : mood === "stressed"
      ? "rgba(255, 120, 160, 0.45)"
      : mood === "confident"
      ? "rgba(120, 255, 200, 0.45)"
      : mood === "tired"
      ? "rgba(255, 200, 120, 0.35)"
      : "rgba(180, 120, 255, 0.4)";

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <motion.div
        className="absolute inset-0"
        style={{ background: "var(--background)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_60%)]" />
      <div
        className="absolute inset-0 opacity-40"
        style={{ backgroundImage: "var(--texture)", mixBlendMode: "screen" }}
      />

      {themeId === "moonlight" && (
        <div className="absolute inset-0 bg-star-dust opacity-40" />
      )}
      {themeId === "cosmic" && (
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,255,240,0.15),transparent,rgba(57,246,255,0.2))] opacity-60" />
      )}
      {themeId === "cafe" && !reduceMotion && <ParticleCanvas variant="dust" />}

      {showSpark && (
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.55)_0.5px,transparent_1px)] opacity-30"
          animate={{ opacity: reduceMotion ? 0.2 : 0.4 }}
        />
      )}
      {showPetal && !reduceMotion && <ParticleCanvas variant="petal" />}
      {showAurora && (
        <motion.div
          className="absolute inset-x-0 top-0 h-[55vh] bg-[radial-gradient(ellipse_at_top,rgba(120,255,245,0.35),transparent_70%)]"
          animate={reduceMotion ? {} : { opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      )}
      {showGolden && (
        <motion.div
          className="absolute inset-0 bg-[conic-gradient(from_180deg_at_50%_20%,rgba(255,214,120,0.2),transparent_40%)]"
          animate={reduceMotion ? {} : { opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      )}
      {showFinale && (
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.25),transparent_60%)]"
          animate={reduceMotion ? {} : { opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      )}

      <motion.div
        className="absolute inset-0"
        animate={reduceMotion ? {} : { opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity }}
        style={{
          background: `radial-gradient(circle at 70% 20%, ${moodGlow}, transparent 60%)`
        }}
      />
    </div>
  );
}
