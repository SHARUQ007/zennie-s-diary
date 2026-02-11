"use client";

import type { ProgressData } from "@/data/progressData";
import DiaryTimeline from "@/components/diary/DiaryTimeline";
import MemoryShelf from "@/components/diary/MemoryShelf";

export default function DiaryView({ data }: { data: ProgressData }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 md:px-8">
      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">Diary Timeline</p>
        <DiaryTimeline entries={data.dailyLog} />
      </section>

      <section className="space-y-4">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">Memory Shelf</p>
        <MemoryShelf />
      </section>
    </div>
  );
}
