"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";

export type ThemeId = "moonlight";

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
