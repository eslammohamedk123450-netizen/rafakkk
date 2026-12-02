import { QURAN_TOTAL_PAGES } from "./khatma";
import { type KhatmaPortion } from "./khatma-plan";

function clamp(page: number): number {
  if (!Number.isInteger(page)) return 1;
  return Math.max(1, Math.min(QURAN_TOTAL_PAGES, page));
}

/** صفحة المتابعة للختمة: الصفحة التي تلي أبعد صفحة سُجّلت مقروءة منذ بدء الختمة، وإلا آخر صفحة فتحها القارئ. */
export function khatmaResumePage(
  pagesReadByDate: Record<string, number[]>,
  startDate: string | undefined,
  lastPage: number,
): number {
  let furthest = 0;
  for (const [date, pages] of Object.entries(pagesReadByDate)) {
    if (startDate && date < startDate) continue;
    for (const page of pages) {
      if (Number.isInteger(page) && page >= 1 && page <= QURAN_TOTAL_PAGES && page > furthest) furthest = page;
    }
  }
  if (furthest === 0) return clamp(lastPage || 1);
  if (furthest >= QURAN_TOTAL_PAGES) return 1;
  return furthest + 1;
}

/** صفحة المتابعة للهدف اليومي: أول صفحة غير مقروءة اليوم من ورد خطة الختم إن وُجد، وإلا آخر صفحة وصل إليها القارئ. */
export function dailyGoalResumePage(
  portion: KhatmaPortion | null,
  readToday: number[],
  lastPage: number,
): number {
  if (portion) {
    const read = new Set(readToday);
    for (let page = portion.fromPage; page <= portion.toPage; page += 1) {
      if (!read.has(page)) return clamp(page);
    }
  }
  return clamp(lastPage || 1);
}

/** موضع جلسة اليوم: آخر صفحة كان القارئ عندها. */
export function sessionResumePage(lastPage: number): number {
  return clamp(lastPage || 1);
}
