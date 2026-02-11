import "./globals.css";

import type { Metadata } from "next";
import { Sora, Caveat } from "next/font/google";
import ClientShell from "@/components/layout/ClientShell";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Zennie's Diary",
  description: "A premium personal exam tracker for Zennie."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${caveat.variable} font-sans text-ink`}>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
