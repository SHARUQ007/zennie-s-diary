"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";

export type ThemeId = "moonlight" | "cherry" | "cosmic" | "cafe";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  description: string;
  preview: string;
  texture: string;
  colors: {
    background: string;
    surface: string;
    surfaceStrong: string;
    accent: string;
    accentSoft: string;
    glow: string;
    ink: string;
    muted: string;
    border: string;
    highlight: string;
  };
}

const themes: ThemeConfig[] = [
  {
    id: "moonlight",
    name: "Moonlight Diary",
    description: "Soft blues, stars, calm glow",
    preview: "linear-gradient(135deg, #0b122a, #27346b 60%, #9ea8ff)",
    texture:
      "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.06), transparent 40%)",
    colors: {
      background: "radial-gradient(circle at top, rgba(38,58,120,0.6), rgba(8,12,24,0.95))",
      surface: "rgba(18, 26, 56, 0.72)",
      surfaceStrong: "rgba(26, 36, 78, 0.92)",
      accent: "#93a8ff",
      accentSoft: "#d0d8ff",
      glow: "rgba(130,160,255,0.55)",
      ink: "#f5f7ff",
      muted: "rgba(207, 214, 255, 0.7)",
      border: "rgba(133, 155, 255, 0.25)",
      highlight: "rgba(255,255,255,0.18)"
    }
  },
  {
    id: "cherry",
    name: "Cherry Blossom",
    description: "Pinks, petals, warm light",
    preview: "linear-gradient(135deg, #ffd5e8, #ff9bc2 60%, #ff5f9f)",
    texture:
      "radial-gradient(circle at 30% 10%, rgba(255,255,255,0.08), transparent 45%)",
    colors: {
      background:
        "radial-gradient(circle at top, rgba(255,212,232,0.9), rgba(255,114,160,0.7) 45%, rgba(77,22,44,0.95))",
      surface: "rgba(64, 18, 40, 0.72)",
      surfaceStrong: "rgba(92, 24, 56, 0.92)",
      accent: "#ff7fb8",
      accentSoft: "#ffd1e6",
      glow: "rgba(255,137,186,0.55)",
      ink: "#fff4f9",
      muted: "rgba(255, 213, 232, 0.75)",
      border: "rgba(255, 170, 207, 0.25)",
      highlight: "rgba(255,255,255,0.22)"
    }
  },
  {
    id: "cosmic",
    name: "Cosmic Neon",
    description: "Dark base, neon aura",
    preview: "linear-gradient(135deg, #0a0f1e, #101d3a 60%, #00eaff)",
    texture:
      "radial-gradient(circle at 60% 20%, rgba(57,246,255,0.08), transparent 40%)",
    colors: {
      background: "radial-gradient(circle at top, rgba(0,255,240,0.2), rgba(5,8,20,0.95))",
      surface: "rgba(10, 16, 32, 0.75)",
      surfaceStrong: "rgba(12, 20, 40, 0.92)",
      accent: "#39f6ff",
      accentSoft: "#a4fbff",
      glow: "rgba(63,246,255,0.55)",
      ink: "#f1fdff",
      muted: "rgba(182, 250, 255, 0.7)",
      border: "rgba(63, 246, 255, 0.25)",
      highlight: "rgba(255,255,255,0.2)"
    }
  },
  {
    id: "cafe",
    name: "Study Café",
    description: "Warm browns, paper glow",
    preview: "linear-gradient(135deg, #f7e6d1, #d1a87f 60%, #8b5e3c)",
    texture:
      "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12), transparent 45%)",
    colors: {
      background: "radial-gradient(circle at top, rgba(255,230,204,0.9), rgba(152,98,63,0.9))",
      surface: "rgba(66, 42, 28, 0.75)",
      surfaceStrong: "rgba(83, 52, 34, 0.92)",
      accent: "#f2c08b",
      accentSoft: "#ffe6c7",
      glow: "rgba(242,192,139,0.45)",
      ink: "#fff7ee",
      muted: "rgba(255, 237, 213, 0.72)",
      border: "rgba(242, 192, 139, 0.28)",
      highlight: "rgba(255,255,255,0.2)"
    }
  }
];

interface ThemeContextValue {
  themeId: ThemeId;
  theme: ThemeConfig;
  setTheme: (id: ThemeId) => void;
  themes: ThemeConfig[];
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [storedTheme, setStoredTheme] = useLocalStorage<ThemeId>("zennie-theme", "moonlight");
  const [themeId, setThemeId] = useState<ThemeId>(storedTheme);

  useEffect(() => {
    setThemeId(storedTheme);
  }, [storedTheme]);

  const theme = useMemo(
    () => themes.find((item) => item.id === themeId) ?? themes[0],
    [themeId]
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.dataset.theme = theme.id;
    root.style.setProperty("--texture", theme.texture);
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value);
    });
  }, [theme]);

  const setTheme = (id: ThemeId) => {
    setStoredTheme(id);
    setThemeId(id);
  };

  return (
    <ThemeContext.Provider value={{ themeId, theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
