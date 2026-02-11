/*
  EDIT THIS OBJECT DAILY – NOTHING ELSE NEEDS TO CHANGE

  This file is used only as a fallback if the Google Sheet is empty.
  Update ONLY the values inside `progressData` below. Keep the shape the same.
  - date: YYYY-MM-DD
  - solvedToday / targetToday
  - solvedTotal / targetTotalQuestions
  - streakDays
  - mood
  - messageFromSharuq
  - subjects (solved/target)
  - dailyLog (optional)
  - cuteLines (keep at least 40 lines)
*/

export type Mood = "calm" | "stressed" | "confident" | "tired" | "excited" | "happy" | "sad" | "anxious";

export interface SubjectProgress {
  name: string;
  target: number;
  solved: number;
}

export interface DailyLogEntry {
  date: string;
  solved: number;
  note?: string;
}

export interface ProgressData {
  date: string; // YYYY-MM-DD
  targetTotalQuestions: number;
  solvedTotal: number;
  targetToday: number;
  solvedToday: number;
  todayTargetTotal?: number;
  todaySolvedTotal?: number;
  todaySubjects?: SubjectProgress[];
  streakDays: number;
  mood: Mood;
  messageFromSharuq: string;
  subjects: SubjectProgress[];
  cuteLines: string[];
  dailyLog?: DailyLogEntry[];
}

export const progressData: ProgressData = {
  date: "02-11-2026",
  targetTotalQuestions: 1200,
  solvedTotal: 486,
  targetToday: 25,
  solvedToday: 18,
  streakDays: 9,
  mood: "confident",
  messageFromSharuq:
    "Proud of how steady you are. Your focus feels like a lighthouse today — calm, bright, unshakable.",
  subjects: [
    { name: "Algebra", target: 300, solved: 142 },
    { name: "Geometry", target: 220, solved: 84 },
    { name: "Calculus", target: 260, solved: 118 },
    { name: "Probability", target: 200, solved: 78 },
    { name: "Logic", target: 220, solved: 64 }
  ],
  cuteLines: [
    "Quiet wins, loud heart.",
    "You and your focus are unstoppable.",
    "Small steps, big love.",
    "I see the effort — it glows.",
    "One page at a time, Zennie.",
    "You make progress look graceful.",
    "Study, then sparkle.",
    "Your consistency is my favorite.",
    "Today is softer because you tried.",
    "Keep going; I’m right here.",
    "Your effort is a love letter.",
    "You’re building a future I believe in.",
    "Focused and fearless, always.",
    "Proud of your steady pace.",
    "Tiny wins, huge heart.",
    "You’re doing better than you think.",
    "I love your quiet determination.",
    "Brave, bright, and brilliant.",
    "Your glow is in the grind.",
    "You’re the calm in my storm.",
    "Consistency looks good on you.",
    "You inspire my favorite kind of peace.",
    "Your focus is a superpower.",
    "You make hard things look gentle.",
    "Every solved question is a promise.",
    "You are stronger than yesterday.",
    "We’re closer with every page.",
    "Your courage is showing.",
    "I believe in your quiet magic.",
    "You’re winning by showing up.",
    "Soft heart, sharp mind.",
    "Your effort is enough, always.",
    "Little progress, big pride.",
    "You are the sweetest kind of steady.",
    "I love how you keep going.",
    "Your pace is perfect for you.",
    "Your brain is blooming.",
    "You’re my favorite achiever.",
    "You are doing this beautifully.",
    "Keep shining, Zennie.",
    "Your dedication is adorable.",
    "You’re writing a story I adore.",
    "Progress looks soft on you.",
    "You are the reason this feels warm."
  ],
  dailyLog: [
    { date: "02-09-2026", solved: 21, note: "Felt steady, solved a tricky set." },
    { date: "02-10-2026", solved: 24, note: "Quick warm-up, strong finish." },
    { date: "02-11-2026", solved: 18, note: "Balanced pace, calm focus." }
  ]
};
