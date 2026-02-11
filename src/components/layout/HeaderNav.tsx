"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useLocalStorage } from "@/lib/useLocalStorage";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Today" },
  { href: "/journey", label: "Journey" },
  { href: "/diary", label: "Diary" }
];

export default function HeaderNav() {
  const pathname = usePathname();
  const { themes, themeId, setTheme } = useTheme();
  const [soundEnabled, setSoundEnabled] = useLocalStorage<boolean>("zennie-sound", true);

  const cycleTheme = () => {
    const index = themes.findIndex((theme) => theme.id === themeId);
    const next = themes[(index + 1) % themes.length];
    setTheme(next.id);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-accent/30 shadow-glow" />
          <span className="font-semibold tracking-wide text-ink">Zennie&apos;s Diary</span>
        </div>

        <nav className="hidden items-center gap-2 rounded-full border border-border/70 bg-surface/70 p-1 text-sm font-medium text-muted shadow-soft md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 transition-colors",
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent/20"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={cn(
                  "relative h-9 w-9 overflow-hidden rounded-2xl border border-border/60 transition",
                  themeId === theme.id ? "ring-2 ring-accent" : "hover:scale-105"
                )}
                aria-label={`Switch to ${theme.name}`}
              >
                <motion.span
                  className="absolute inset-0"
                  style={{ background: theme.preview }}
                  animate={{ opacity: themeId === theme.id ? 1 : 0.7 }}
                />
              </button>
            ))}
          </div>

          <button
            onClick={cycleTheme}
            className="rounded-full border border-border/60 bg-surface/70 px-3 py-2 text-xs uppercase tracking-[0.2em] text-muted sm:hidden"
          >
            Theme
          </button>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="flex items-center gap-2 rounded-full border border-border/60 bg-surface/70 px-3 py-2 text-xs uppercase tracking-[0.2em] text-muted transition hover:text-ink"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            Sound {soundEnabled ? "On" : "Off"}
          </button>
        </div>
      </div>

      <nav className="flex items-center justify-center gap-2 border-t border-border/50 bg-surface/40 px-4 py-2 text-sm font-medium text-muted md:hidden">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full px-3 py-2 transition-colors",
                isActive ? "text-ink" : "text-muted"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill-mobile"
                  className="absolute inset-0 rounded-full bg-accent/20"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
