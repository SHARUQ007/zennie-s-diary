"use client";

import AnimatedBackground from "@/components/background/AnimatedBackground";
import Footer from "@/components/layout/Footer";
import HeaderNav from "@/components/layout/HeaderNav";
import PageTransition from "@/components/layout/PageTransition";
import UnlockToast from "@/components/gamification/UnlockToast";
import { ThemeProvider } from "@/lib/theme";
import { MilestonesProvider } from "@/lib/milestones";
import { ProgressDataProvider, useProgressData } from "@/lib/progressDataContext";
import { getOverallPct } from "@/lib/progress";

function ShellInner({ children }: { children: React.ReactNode }) {
  const { data } = useProgressData();
  const overallPct = getOverallPct(data);

  return (
    <ThemeProvider>
      <MilestonesProvider overallPct={overallPct}>
        <AnimatedBackground mood={data.mood} />
        <HeaderNav />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <UnlockToast />
      </MilestonesProvider>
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
