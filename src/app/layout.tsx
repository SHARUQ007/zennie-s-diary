import "./globals.css";

import type { Metadata } from "next";
import { Sora, Caveat } from "next/font/google";
import HeaderNav from "@/components/layout/HeaderNav";
import PageTransition from "@/components/layout/PageTransition";
import Footer from "@/components/layout/Footer";
import AnimatedBackground from "@/components/background/AnimatedBackground";
import UnlockToast from "@/components/gamification/UnlockToast";
import { ThemeProvider } from "@/lib/theme";
import { MilestonesProvider } from "@/lib/milestones";
import { progressData } from "@/data/progressData";
import { getOverallPct } from "@/lib/progress";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Zennie's Diary",
  description: "A premium personal exam tracker for Zennie."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const overallPct = getOverallPct(progressData);

  return (
    <html lang="en">
      <body className={`${sora.variable} ${caveat.variable} font-sans text-ink`}>
        <ThemeProvider>
          <MilestonesProvider overallPct={overallPct}>
            <AnimatedBackground mood={progressData.mood} />
            <HeaderNav />
            <PageTransition>{children}</PageTransition>
            <Footer />
            <UnlockToast />
          </MilestonesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
