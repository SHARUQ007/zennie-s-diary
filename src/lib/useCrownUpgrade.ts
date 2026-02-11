"use client";

import { useEffect, useState } from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";
import type { CrownTierId } from "@/lib/progress";

export function useCrownUpgrade(currentTier: CrownTierId) {
  const [storedTier, setStoredTier] = useLocalStorage<CrownTierId>(
    "zennie-crown-tier",
    currentTier
  );
  const [isUpgrade, setIsUpgrade] = useState(false);

  useEffect(() => {
    const tiers: CrownTierId[] = ["bronze", "silver", "gold", "diamond", "legend"];
    const currentIndex = tiers.indexOf(currentTier);
    const storedIndex = tiers.indexOf(storedTier);

    if (currentIndex > storedIndex) {
      setIsUpgrade(true);
      setStoredTier(currentTier);
    }
  }, [currentTier, setStoredTier, storedTier]);

  const acknowledge = () => setIsUpgrade(false);

  return { isUpgrade, acknowledge };
}
