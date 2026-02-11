"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AnimatedBackground from "@/components/background/AnimatedBackground";
import Footer from "@/components/layout/Footer";
import HeaderNav from "@/components/layout/HeaderNav";
import PageTransition from "@/components/layout/PageTransition";
import { ThemeProvider } from "@/lib/theme";
import { ProgressDataProvider, useProgressData } from "@/lib/progressDataContext";
import type { Mood } from "@data/progressData";
import LoadingScreen from "@/components/ui/LoadingScreen";

const moodTints: Record<Mood, { primary: string; soft: string }> = {
  calm: { primary: "rgba(120,180,255,0.6)", soft: "rgba(120,180,255,0.25)" },
  stressed: { primary: "rgba(255,120,160,0.6)", soft: "rgba(255,120,160,0.25)" },
  confident: { primary: "rgba(120,255,200,0.6)", soft: "rgba(120,255,200,0.25)" },
  tired: { primary: "rgba(255,200,120,0.55)", soft: "rgba(255,200,120,0.22)" },
  excited: { primary: "rgba(180,120,255,0.6)", soft: "rgba(180,120,255,0.25)" },
  happy: { primary: "rgba(255,210,120,0.6)", soft: "rgba(255,210,120,0.25)" },
  sad: { primary: "rgba(140,160,220,0.6)", soft: "rgba(140,160,220,0.25)" },
  anxious: { primary: "rgba(255,160,210,0.6)", soft: "rgba(255,160,210,0.25)" }
};

function ShellInner({ children }: { children: React.ReactNode }) {
  const { data, loading } = useProgressData();
  const pathname = usePathname();
  const [routeLoading, setRouteLoading] = useState(false);

  useEffect(() => {
    setRouteLoading(true);
    const timer = setTimeout(() => setRouteLoading(false), 350);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const tint = moodTints[data.mood];
    root.style.setProperty("--mood", tint.primary);
    root.style.setProperty("--mood-soft", tint.soft);
  }, [data.mood]);

  return (
    <ThemeProvider>
      <AnimatedBackground mood={data.mood} />
      <HeaderNav />
      {loading || routeLoading ? <LoadingScreen /> : <PageTransition>{children}</PageTransition>}
      <Footer />
    </ThemeProvider>
  );
}

export default function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <ProgressDataProvider>
      <ShellInner>{children}</ShellInner>
    </ProgressDataProvider>
  );
}
