// خطة ختم القرآن في رمضان: توزيع الصفحات الباقية على الأيام الباقية من الشهر.
// المنطق خالص بلا واجهة حتى يُختبر وحده. ثوابت المصحف من lib/quran/khatma.

import { PAGES_PER_JUZ, QURAN_TOTAL_PAGES } from "./khatma";

export const RAMADAN_DAY_OPTIONS = [29, 30] as const;
export const RAMADAN_PLAN_MAX_DAYS = 60;

export type RamadanPlanDay = {
  /** رقم اليوم في الخطة (١ = أول يوم من الأيام الباقية). */
  day: number;
  fromPage: number;
  toPage: number;
  pages: number;
  /** الجزء الذي تبدأ فيه قراءة اليوم. */
  startJuz: number;
  /** الجزء الذي تنتهي فيه قراءة اليوم. */
  endJuz: number;
};

export type RamadanPlan = {
  days: number;
  startPage: number;
  totalPages: number;
  /** نصيب اليوم العادي من الصفحات. */
  basePerDay: number;
  /** كم يومًا في أول الخطة يأخذ صفحة زائدة حتى لا تضيع الكسور. */
  extraDays: number;
  schedule: RamadanPlanDay[];
  /** صحيح إذا كان المستخدم قد أتم المصحف كله قبل بدء الخطة. */
  alreadyDone: boolean;
};

export function juzOfPage(page: number): number {
  return Math.min(30, Math.max(1, Math.ceil(page / PAGES_PER_JUZ)));
}

/**
 * يبني خطة ختم من الصفحة التالية لما قُرئ حتى آخر المصحف.
 * يرجع null إذا كانت المدخلات خارج الحدود.
 */
export function buildRamadanPlan(days: number, pagesRead: number): RamadanPlan | null {
  if (!Number.isInteger(days) || days < 1 || days > RAMADAN_PLAN_MAX_DAYS) return null;
  if (!Number.isInteger(pagesRead) || pagesRead < 0 || pagesRead > QURAN_TOTAL_PAGES) return null;
  const startPage = pagesRead + 1;
  const totalPages = QURAN_TOTAL_PAGES - pagesRead;
  if (totalPages === 0) {
    return { days, startPage, totalPages, basePerDay: 0, extraDays: 0, schedule: [], alreadyDone: true };
  }
  const basePerDay = Math.floor(totalPages / days);
  const extraDays = totalPages % days;
  const schedule: RamadanPlanDay[] = [];
  let cursor = startPage;
  for (let day = 1; day <= days; day += 1) {
    const pages = basePerDay + (day <= extraDays ? 1 : 0);
    if (pages === 0) break;
    const fromPage = cursor;
    const toPage = cursor + pages - 1;
    schedule.push({ day, fromPage, toPage, pages, startJuz: juzOfPage(fromPage), endJuz: juzOfPage(toPage) });
    cursor = toPage + 1;
  }
  return { days, startPage, totalPages, basePerDay, extraDays, schedule, alreadyDone: false };
}
