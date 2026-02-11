"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { progressData, type Mood, type ProgressData, type DailyLogEntry } from "@data/progressData";
import { sheetConfig } from "@data/sheetConfig";
import { fetchSheetCsv, parseCsv, toObjects } from "@/lib/googleSheet";

const ProgressDataContext = createContext<{ data: ProgressData; loading: boolean } | null>(null);

const moodOptions: Mood[] = [
  "calm",
  "stressed",
  "confident",
  "tired",
  "excited",
  "happy",
  "sad",
  "anxious"
];

function safeNumber(value: string, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function normalizeHeader(header: string) {
  return header.replace(/\s+/g, "").toLowerCase();
}

function pick(row: Record<string, string>, key: string) {
  const found = Object.keys(row).find((header) => normalizeHeader(header) === normalizeHeader(key));
  return found ? row[found] : "";
}

function parseDateValue(value: string) {
  if (!value) return null;
  const parts = value.split("-").map((part) => part.trim());
  if (parts.length !== 3) return null;
  if (parts[0].length === 4) {
    const [year, month, day] = parts.map((part) => Number(part));
    if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) return null;
    return new Date(year, month - 1, day);
  }
  const [month, day, year] = parts.map((part) => Number(part));
  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) return null;
  return new Date(year, month - 1, day);
}

function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(value: string) {
  const parsed = parseDateValue(value);
  if (!parsed) return value;
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  const year = parsed.getFullYear();
  return `${month}-${day}-${year}`;
}

function pickLatestProgressRow(rows: Array<Record<string, string>>) {
  if (!rows.length) return null;
  let latestRow = rows[rows.length - 1];
  let latestTime = -Infinity;

  rows.forEach((row) => {
    const dateValue = pick(row, "date");
    const parsed = parseDateValue(dateValue);
    if (!parsed) return;
    const time = parsed.getTime();
    if (Number.isFinite(time) && time > latestTime) {
      latestTime = time;
      latestRow = row;
    }
  });

  return latestRow;
}

function computeStreak(
  dailyTotals: Array<{ date: Date; solved: number; target: number }>,
  latestDate: Date
) {
  if (!dailyTotals.length) return 0;
  const byDate = new Map(
    dailyTotals.map((entry) => [
      formatDateKey(entry.date),
      { solved: entry.solved, target: entry.target }
    ])
  );

  const latestKey = formatDateKey(latestDate);
  const latestEntry = byDate.get(latestKey);
  const latestMet =
    latestEntry && latestEntry.target > 0 && latestEntry.solved >= latestEntry.target;

  const cursor = new Date(latestDate);
  if (!latestMet) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (true) {
    const key = formatDateKey(cursor);
    const entry = byDate.get(key);
    if (!entry || entry.target <= 0 || entry.solved < entry.target) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

async function loadProgressFromSheets() {
  const [progressCsv, subjectsCsv, moodCsv, messageCsv] = await Promise.all([
    fetchSheetCsv(sheetConfig.sheetId, sheetConfig.tabs.progress),
    fetchSheetCsv(sheetConfig.sheetId, sheetConfig.tabs.subjects),
    fetchSheetCsv(sheetConfig.sheetId, sheetConfig.tabs.moods),
    fetchSheetCsv(sheetConfig.sheetId, sheetConfig.tabs.messages)
  ]);

  const progressRows = toObjects(parseCsv(progressCsv));
  const subjectsRows = toObjects(parseCsv(subjectsCsv));
  const moodRows = toObjects(parseCsv(moodCsv));
  const messageRows = toObjects(parseCsv(messageCsv));

  const base = { ...progressData };

  const moodMap = new Map<number, string>();
  if (moodRows.length) {
    moodRows.forEach((row) => {
      const code = safeNumber(pick(row, "mood_code"), NaN);
      const label = pick(row, "mood");
      if (Number.isFinite(code) && label) {
        moodMap.set(code, label);
      }
    });
  }

  const messageMap = new Map<number, string>();
  if (messageRows.length) {
    messageRows.forEach((row) => {
      const code = safeNumber(pick(row, "message_code"), NaN);
      const text = pick(row, "messages") || pick(row, "message");
      if (Number.isFinite(code) && text) {
        messageMap.set(code, text);
      }
    });
  }

  let subjectCode = NaN;
  let subjectName = "";
  let subjectsWithCodes: Array<{ name: string; code: number; target: number; solved: number }> = [];
  const subjectNameByCode = new Map<number, string>();
  if (subjectsRows.length) {
    subjectsWithCodes = subjectsRows
      .map((row) => {
        const name = pick(row, "subject") || pick(row, "name");
        const code = safeNumber(pick(row, "subject_code"), NaN);
        return { name, code };
      })
      .filter((subject) => subject.name.length)
      .map((subject) => ({ name: subject.name, code: subject.code, target: 0, solved: 0 }));
    subjectsWithCodes.forEach((subject) => {
      if (Number.isFinite(subject.code)) {
        subjectNameByCode.set(subject.code, subject.name);
      }
    });
    base.subjects = subjectsWithCodes.map((subject) => ({
      name: subject.name,
      target: subject.target,
      solved: subject.solved
    }));
  }

  if (progressRows.length) {
    const row = pickLatestProgressRow(progressRows) ?? progressRows[0];
    const date = pick(row, "date") || base.date;
    const targetToday = safeNumber(pick(row, "targetToday"), base.targetToday);
    const solvedToday = safeNumber(pick(row, "solvedToday"), base.solvedToday);
    subjectCode = safeNumber(pick(row, "subject_code"), NaN);
    const moodCode = safeNumber(pick(row, "mood_code"), NaN);
    const messageCode = safeNumber(pick(row, "message_code"), NaN);

    base.date = formatDisplayDate(date);
    base.targetToday = targetToday;
    base.solvedToday = solvedToday;

    const mood = moodMap.get(moodCode) as Mood | undefined;
    if (mood && moodOptions.includes(mood)) {
      base.mood = mood;
    }

    const message = messageMap.get(messageCode);
    if (message) {
      base.messageFromSharuq = message;
    }

    const subjectTotals = new Map<number, { target: number; solved: number }>();
    const todaySubjectTotals = new Map<number, { target: number; solved: number }>();
    const dailyTotals = new Map<
      string,
      {
        dateLabel: string;
        parsed: Date | null;
        solved: number;
        target: number;
        subjects: Set<string>;
      }
    >();
    let overallTarget = 0;
    let overallSolved = 0;
    let todayTargetSum = 0;
    let todaySolvedSum = 0;
    const latestParsed = parseDateValue(date);
    const latestKey = latestParsed ? formatDateKey(latestParsed) : date;

    progressRows.forEach((progressRow) => {
      const rowDate = pick(progressRow, "date") || "";
      const rowTarget = safeNumber(pick(progressRow, "targetToday"), 0);
      const rowSolved = safeNumber(pick(progressRow, "solvedToday"), 0);
      const rowSubjectCode = safeNumber(pick(progressRow, "subject_code"), NaN);
      const parsed = parseDateValue(rowDate);
      const rowKey = parsed ? formatDateKey(parsed) : rowDate;

      overallTarget += rowTarget;
      overallSolved += rowSolved;

      if (Number.isFinite(rowSubjectCode)) {
        const current = subjectTotals.get(rowSubjectCode) ?? { target: 0, solved: 0 };
        subjectTotals.set(rowSubjectCode, {
          target: current.target + rowTarget,
          solved: current.solved + rowSolved
        });
      }

      if (rowKey) {
        const current = dailyTotals.get(rowKey) ?? {
          dateLabel: formatDisplayDate(rowDate),
          parsed,
          solved: 0,
          target: 0,
          subjects: new Set<string>()
        };
        current.solved += rowSolved;
        current.target += rowTarget;
        if (Number.isFinite(rowSubjectCode)) {
          const name = subjectNameByCode.get(rowSubjectCode);
          if (name) current.subjects.add(name);
        }
        dailyTotals.set(rowKey, current);
      }

      if (rowKey && rowKey === latestKey) {
        todayTargetSum += rowTarget;
        todaySolvedSum += rowSolved;
        if (Number.isFinite(rowSubjectCode)) {
          const current = todaySubjectTotals.get(rowSubjectCode) ?? { target: 0, solved: 0 };
          todaySubjectTotals.set(rowSubjectCode, {
            target: current.target + rowTarget,
            solved: current.solved + rowSolved
          });
        }
      }
    });

    if (subjectsWithCodes.length) {
      subjectsWithCodes = subjectsWithCodes.map((subject) => {
        if (subjectTotals.has(subject.code)) {
          const totals = subjectTotals.get(subject.code)!;
          return { ...subject, target: totals.target, solved: totals.solved };
        }
        return subject;
      });
      base.subjects = subjectsWithCodes.map((subject) => ({
        name: subject.name,
        target: subject.target,
        solved: subject.solved
      }));
    }

    if (!subjectsWithCodes.length && subjectTotals.size) {
      base.subjects = Array.from(subjectTotals.entries()).map(([code, totals]) => ({
        name: subjectNameByCode.get(code) ?? `Subject ${code}`,
        target: totals.target,
        solved: totals.solved
      }));
    }

    base.targetTotalQuestions = overallTarget || base.targetTotalQuestions;
    base.solvedTotal = overallSolved || base.solvedTotal;

    base.todayTargetTotal = todayTargetSum || base.targetToday;
    base.todaySolvedTotal = todaySolvedSum || base.solvedToday;
    base.targetToday = base.todayTargetTotal;
    base.solvedToday = base.todaySolvedTotal;
    if (todaySubjectTotals.size) {
      base.todaySubjects = Array.from(todaySubjectTotals.entries()).map(([code, totals]) => ({
        name: subjectNameByCode.get(code) ?? `Subject ${code}`,
        target: totals.target,
        solved: totals.solved
      }));
    }

    if (Number.isFinite(subjectCode)) {
      subjectName = subjectNameByCode.get(subjectCode) ?? "";
    }

    const dailyEntries = Array.from(dailyTotals.values())
      .map((entry) => {
        const subjects = Array.from(entry.subjects);
        return {
          date: entry.dateLabel,
          solved: entry.solved,
          note:
            subjects.length === 1
              ? `Subject: ${subjects[0]}`
              : subjects.length
              ? `Subjects: ${subjects.join(", ")}`
              : undefined,
          parsed: entry.parsed
        };
      })
      .sort((a, b) => {
        if (a.parsed && b.parsed) return b.parsed.getTime() - a.parsed.getTime();
        if (a.parsed) return -1;
        if (b.parsed) return 1;
        return 0;
      })
      .map(({ parsed, ...entry }) => entry as DailyLogEntry);

    base.dailyLog = dailyEntries.length
      ? dailyEntries
      : ([
          {
            date: formatDisplayDate(date),
            solved: solvedToday,
            note: subjectName ? `Subject: ${subjectName}` : undefined
          }
        ] as DailyLogEntry[]);

    if (latestParsed) {
      const streakEntries = Array.from(dailyTotals.values())
        .filter((entry) => entry.parsed)
        .map((entry) => ({
          date: entry.parsed as Date,
          solved: entry.solved,
          target: entry.target
        }));
      base.streakDays = computeStreak(streakEntries, latestParsed);
    } else {
      base.streakDays =
        base.streakDays ||
        (base.targetToday > 0 && base.solvedToday >= base.targetToday ? 1 : 0);
    }
  }

  if (messageMap.size) {
    base.cuteLines = Array.from(messageMap.values());
  }

  return base;
}

export function ProgressDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ProgressData>(progressData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    loadProgressFromSheets()
      .then((loaded) => {
        if (mounted) setData(loaded);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo(() => ({ data, loading }), [data, loading]);

  return <ProgressDataContext.Provider value={value}>{children}</ProgressDataContext.Provider>;
}

export function useProgressData() {
  const ctx = useContext(ProgressDataContext);
  if (!ctx) throw new Error("useProgressData must be used within ProgressDataProvider");
  return ctx;
}
