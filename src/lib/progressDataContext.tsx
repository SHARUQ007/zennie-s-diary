"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { progressData, type Mood, type ProgressData, type DailyLogEntry } from "@/data/progressData";
import { sheetConfig } from "@/data/sheetConfig";
import { fetchSheetCsv, parseCsv, toObjects } from "@/lib/googleSheet";

const ProgressDataContext = createContext<{ data: ProgressData; loading: boolean } | null>(null);

const moodOptions: Mood[] = ["calm", "stressed", "confident", "tired", "excited"];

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

async function loadProgressFromSheets() {
  const [progressCsv, subjectsCsv, cuteCsv, logCsv] = await Promise.all([
    fetchSheetCsv(sheetConfig.sheetId, sheetConfig.tabs.progress),
    fetchSheetCsv(sheetConfig.sheetId, sheetConfig.tabs.subjects),
    fetchSheetCsv(sheetConfig.sheetId, sheetConfig.tabs.cuteLines),
    fetchSheetCsv(sheetConfig.sheetId, sheetConfig.tabs.dailyLog)
  ]);

  const progressRows = toObjects(parseCsv(progressCsv));
  const subjectsRows = toObjects(parseCsv(subjectsCsv));
  const cuteRows = parseCsv(cuteCsv);
  const logRows = toObjects(parseCsv(logCsv));

  const base = { ...progressData };

  if (progressRows.length) {
    const row = progressRows[0];
    const mood = pick(row, "mood") as Mood;
    base.date = pick(row, "date") || base.date;
    base.targetTotalQuestions = safeNumber(pick(row, "targetTotalQuestions"), base.targetTotalQuestions);
    base.solvedTotal = safeNumber(pick(row, "solvedTotal"), base.solvedTotal);
    base.targetToday = safeNumber(pick(row, "targetToday"), base.targetToday);
    base.solvedToday = safeNumber(pick(row, "solvedToday"), base.solvedToday);
    base.streakDays = safeNumber(pick(row, "streakDays"), base.streakDays);
    base.mood = moodOptions.includes(mood) ? mood : base.mood;
    base.messageFromSharuq = pick(row, "messageFromSharuq") || base.messageFromSharuq;
  }

  if (subjectsRows.length) {
    base.subjects = subjectsRows
      .map((row) => ({
        name: pick(row, "name"),
        target: safeNumber(pick(row, "target"), 0),
        solved: safeNumber(pick(row, "solved"), 0)
      }))
      .filter((subject) => subject.name.length);
  }

  if (cuteRows.length) {
    const [firstRow, ...rest] = cuteRows;
    const hasHeader = firstRow[0] && normalizeHeader(firstRow[0]) === "line";
    const dataRows = hasHeader ? rest : cuteRows;
    const lines = dataRows
      .map((row) => row[0])
      .filter((line) => line && line.length);
    if (lines.length) {
      base.cuteLines = lines;
    }
  }

  if (logRows.length) {
    base.dailyLog = logRows
      .map((row) => ({
        date: pick(row, "date"),
        solved: safeNumber(pick(row, "solved"), 0),
        note: pick(row, "note")
      }))
      .filter((entry) => entry.date.length) as DailyLogEntry[];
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
