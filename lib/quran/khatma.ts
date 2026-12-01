import type { QuranPlanMode } from "./progress";

export const QURAN_TOTAL_PAGES = 604;
export const PAGES_PER_JUZ = 20;

export type KhatmaSummary = {
  pagesRead: number;
  pagesRemaining: number;
  percent: number;
  completed: boolean;
  dailyPages: number | null;
  daysToFinish: number | null;
  pagesPerDayNeeded: number | null;
};

/** عدد الصفحات الفريدة المسجلة منذ بداية الختمة الحالية. */
export function countKhatmaPages(pagesReadByDate: Record<string, number[]>, startDate?: string): number {
  const seen = new Set<number>();
  for (const [date, pages] of Object.entries(pagesReadByDate)) {
    if (startDate && date < startDate) continue;
    for (const page of pages) if (Number.isInteger(page) && page >= 1 && page <= QURAN_TOTAL_PAGES) seen.add(page);
  }
  return seen.size;
}

export function dailyPagesForPlan(mode: QuranPlanMode, target: number): number | null {
  if (mode === "pages") return target;
  if (mode === "juz") return target * PAGES_PER_JUZ;
  return null;
}

export function summarizeKhatma(input: {
  pagesReadByDate: Record<string, number[]>;
  startDate?: string;
  mode: QuranPlanMode;
  target: number;
  daysLeftToEndDate?: number | null;
}): KhatmaSummary {
  const pagesRead = countKhatmaPages(input.pagesReadByDate, input.startDate);
  const pagesRemaining = Math.max(0, QURAN_TOTAL_PAGES - pagesRead);
  const dailyPages = dailyPagesForPlan(input.mode, input.target);
  const daysToFinish = dailyPages && dailyPages > 0 ? Math.ceil(pagesRemaining / dailyPages) : null;
  const days = input.daysLeftToEndDate;
  const pagesPerDayNeeded = days != null && days > 0 && pagesRemaining > 0 ? Math.ceil(pagesRemaining / days) : null;
  return {
    pagesRead,
    pagesRemaining,
    percent: Math.round((pagesRead / QURAN_TOTAL_PAGES) * 100),
    completed: pagesRead >= QURAN_TOTAL_PAGES,
    dailyPages,
    daysToFinish,
    pagesPerDayNeeded,
  };
}
