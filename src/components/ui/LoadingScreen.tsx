"use client";

export default function LoadingScreen() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-6 px-4 py-20 md:px-8">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 rounded-[28px] border border-white/10 bg-surface/80 shadow-soft" />
        <div className="absolute inset-1 rounded-[24px] border border-white/20" />
        <div className="absolute inset-2 rounded-[20px] border-2 border-transparent border-t-accent/80 animate-spin" />
        <div className="absolute inset-3 rounded-[16px] border border-white/10 bg-black/10" />
      </div>
      <div className="w-full max-w-sm space-y-3">
        <div className="relative h-3 overflow-hidden rounded-full bg-white/10">
          <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </div>
        <div className="relative h-3 overflow-hidden rounded-full bg-white/10">
          <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
        <div className="relative h-3 overflow-hidden rounded-full bg-white/10">
          <div className="absolute inset-y-0 left-0 w-3/4 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer" />
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs font-semibold text-muted/80">
        <span className="h-2 w-2 animate-pulse rounded-full bg-accent/70" />
        <span className="h-2 w-2 animate-pulse rounded-full bg-accent/50" />
        <span className="h-2 w-2 animate-pulse rounded-full bg-accent/40" />
      </div>
    </div>
  );
}
