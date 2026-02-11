"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { milestoneThresholds } from "@/lib/progress";
import { useLocalStorage } from "@/lib/useLocalStorage";

interface MilestonesContextValue {
  unlocked: string[];
  newlyUnlocked: string[];
  acknowledge: () => void;
  overallPct: number;
}

const MilestonesContext = createContext<MilestonesContextValue | null>(null);

export function MilestonesProvider({
  overallPct,
  children
}: {
  overallPct: number;
  children: React.ReactNode;
}) {
  const [storedUnlocked, setStoredUnlocked] = useLocalStorage<string[]>(
    "zennie-milestones",
    []
  );
  const [newlyUnlocked, setNewlyUnlocked] = useState<string[]>([]);

  useEffect(() => {
    const newly = milestoneThresholds
      .filter((milestone) => overallPct >= milestone.pct)
      .map((milestone) => milestone.id)
      .filter((id) => !storedUnlocked.includes(id));

    if (newly.length) {
      setStoredUnlocked([...storedUnlocked, ...newly]);
      setNewlyUnlocked(newly);
    }
  }, [overallPct, setStoredUnlocked, storedUnlocked]);

  const acknowledge = () => setNewlyUnlocked([]);

  const value = useMemo(
    () => ({
      unlocked: storedUnlocked,
      newlyUnlocked,
      acknowledge,
      overallPct
    }),
    [storedUnlocked, newlyUnlocked, overallPct]
  );

  return <MilestonesContext.Provider value={value}>{children}</MilestonesContext.Provider>;
}

export function useMilestonesContext() {
  const ctx = useContext(MilestonesContext);
  if (!ctx) throw new Error("useMilestonesContext must be used within MilestonesProvider");
  return ctx;
}
