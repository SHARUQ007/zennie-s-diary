"use client";

import HomeView from "@/components/pages/HomeView";
import { useProgressData } from "@/lib/progressDataContext";

export default function HomePage() {
  const { data } = useProgressData();
  return <HomeView data={data} />;
}
