"use client";

import JourneyView from "@/components/pages/JourneyView";
import { useProgressData } from "@/lib/progressDataContext";

export default function JourneyPage() {
  const { data } = useProgressData();
  return <JourneyView data={data} />;
}
