"use client";

import DiaryView from "@/components/pages/DiaryView";
import { useProgressData } from "@/lib/progressDataContext";

export default function DiaryPage() {
  const { data } = useProgressData();
  return <DiaryView data={data} />;
}
