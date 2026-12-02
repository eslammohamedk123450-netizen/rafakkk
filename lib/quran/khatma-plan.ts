// خطة الختم والورد: يختار المستخدم مدة (٣٠ أو ٦٠ أو ٩٠ يومًا) فيوزع التطبيق صفحات المصحف
// على أيامها بلا كسور ضائعة، وتُتابع القراءة بالصفحات التي تُسجَّل في المصحف.
// دوال نقية بلا واجهة حتى تُختبر وحدها. ثوابت المصحف من lib/quran/khatma.

import { QURAN_TOTAL_PAGES } from "./khatma";
import { juzOfPage } from "./ramadan-plan";

export const KHATMA_DAY_CHOICES = [30, 60, 90] as const;
export const KHATMA_MIN_DAYS = 7;
export const KHATMA_MAX_DAYS = 365;
export const DEFAULT_KHATMA_REMINDER_TIME = "18:00";

export type KhatmaPlan = {
  /** عدد أيام الخطة. */
  days: number;
  /** تاريخ أول يوم بصيغة السنة-الشهر-اليوم على تقويم الجهاز. */
  startDate: string;
  reminderEnabled: boolean;
  /** وقت التذكير اليومي بصيغة ٢٤ ساعة "HH:MM". */
  reminderTime: string;
};

export type KhatmaPortion = {
  /** رقم اليوم في الخطة بدءًا من ١. */
  day: number;
  fromPage: number;
  toPage: number;
  pages: number;
  startJuz: number;
  endJuz: number;
};

export type KhatmaStatus = {
  /** الصفحات الفريدة المقروءة منذ بدء الخطة. */
  read: number;
  remaining: number;
  percent: number;
  completed: boolean;
  /** رقم يوم اليوم في الخطة (١ = يوم البدء)، وقد يتجاوز عدد الأيام إن تأخر المستخدم. */
  dayIndex: number;
  daysLeft: number;
  overdue: boolean;
  /** ورد هذا اليوم من الجدول، أو null خارج أيام الخطة. */
  portion: KhatmaPortion | null;
  /** كم صفحة من ورد اليوم سُجلت قراءتها اليوم. */
  portionReadToday: number;
  portionDoneToday: boolean;
  /** ما كان يجب أن يُقرأ حتى اليوم حسب الجدول. */
  expectedByToday: number;
  /** الفرق بين المقروء الفعلي والمفترض: موجب = متقدم، سالب = متأخر. */
  delta: number;
  /** الصفحات اليومية اللازمة لإتمام الباقي في الأيام الباقية. */
  pagesPerDayNeeded: number | null;
};

export function isValidDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** عدد الأيام من from إلى to (to - from)، بلا اعتماد على المنطقة الزمنية. */
export function dateKeyDiff(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

export function createKhatmaPlan(input: { days: number; startDate: string; reminderTime?: string }): KhatmaPlan | null {
  if (!Number.isInteger(input.days) || input.days < KHATMA_MIN_DAYS || input.days > KHATMA_MAX_DAYS) return null;
  if (!isValidDateKey(input.startDate)) return null;
  const reminderTime = input.reminderTime ?? DEFAULT_KHATMA_REMINDER_TIME;
  return { days: input.days, startDate: input.startDate, reminderEnabled: true, reminderTime };
}

/** يوزع صفحات المصحف كلها على أيام الخطة، والصفحات الزائدة على الأيام الأولى حتى لا تضيع الكسور. */
export function khatmaSchedule(days: number): KhatmaPortion[] {
  if (!Number.isInteger(days) || days < 1) return [];
  const base = Math.floor(QURAN_TOTAL_PAGES / days);
  const extra = QURAN_TOTAL_PAGES % days;
  const schedule: KhatmaPortion[] = [];
  let cursor = 1;
  for (let day = 1; day <= days; day += 1) {
    const pages = base + (day <= extra ? 1 : 0);
    if (pages === 0) break;
    const fromPage = cursor;
    const toPage = cursor + pages - 1;
    schedule.push({ day, fromPage, toPage, pages, startJuz: juzOfPage(fromPage), endJuz: juzOfPage(toPage) });
    cursor = toPage + 1;
  }
  return schedule;
}

/** الصفحات الفريدة المقروءة منذ بدء الخطة (تُسجَّل من شاشة المصحف). */
export function pagesReadSince(pagesReadByDate: Record<string, number[]>, startDate: string): Set<number> {
  const seen = new Set<number>();
  for (const [date, pages] of Object.entries(pagesReadByDate)) {
    if (date < startDate) continue;
    for (const page of pages) if (Number.isInteger(page) && page >= 1 && page <= QURAN_TOTAL_PAGES) seen.add(page);
  }
  return seen;
}

/** ورد يوم معين من الجدول، أو null إذا كان التاريخ قبل بدء الخطة أو بعد نهايتها. */
export function portionForDate(plan: KhatmaPlan, dateKey: string): KhatmaPortion | null {
  if (!isValidDateKey(dateKey)) return null;
  const index = dateKeyDiff(plan.startDate, dateKey);
  if (index < 0 || index >= plan.days) return null;
  return khatmaSchedule(plan.days)[index] ?? null;
}

/** كم صفحة من نطاق ورد اليوم سُجلت قراءتها في ذلك اليوم نفسه. */
export function portionReadOn(portion: KhatmaPortion, dateKey: string, pagesReadByDate: Record<string, number[]>): number {
  const read = pagesReadByDate[dateKey] ?? [];
  return read.filter((page) => page >= portion.fromPage && page <= portion.toPage).length;
}

/** ما كان يجب أن يُنجز من الصفحات حتى نهاية هذا اليوم حسب الجدول. */
export function expectedReadByDate(plan: KhatmaPlan, dateKey: string): number {
  const index = dateKeyDiff(plan.startDate, dateKey);
  if (index < 0) return 0;
  const schedule = khatmaSchedule(plan.days);
  let total = 0;
  for (let i = 0; i <= Math.min(index, schedule.length - 1); i += 1) total += schedule[i].pages;
  return total;
}

export function khatmaStatus(plan: KhatmaPlan, today: string, pagesReadByDate: Record<string, number[]>): KhatmaStatus {
  const read = pagesReadSince(pagesReadByDate, plan.startDate).size;
  const remaining = Math.max(0, QURAN_TOTAL_PAGES - read);
  const completed = read >= QURAN_TOTAL_PAGES;
  const dayIndex = isValidDateKey(today) ? dateKeyDiff(plan.startDate, today) + 1 : 1;
  const daysLeft = Math.max(0, plan.days - dayIndex + 1);
  const overdue = !completed && dayIndex > plan.days;
  const portion = portionForDate(plan, today);
  const portionReadToday = portion ? portionReadOn(portion, today, pagesReadByDate) : 0;
  const expectedByToday = expectedReadByDate(plan, today);
  return {
    read,
    remaining,
    percent: Math.round((read / QURAN_TOTAL_PAGES) * 100),
    completed,
    dayIndex,
    daysLeft,
    overdue,
    portion,
    portionReadToday,
    portionDoneToday: portion !== null && portionReadToday >= portion.pages,
    expectedByToday,
    delta: read - expectedByToday,
    pagesPerDayNeeded: !completed && daysLeft > 0 ? Math.ceil(remaining / daysLeft) : null,
  };
}

/** هل غطت القراءة المسجلة كل صفحات يوم معين من الجدول؟ */
export function portionFullyRead(portion: KhatmaPortion, pagesReadByDate: Record<string, number[]>, startDate: string): boolean {
  const read = pagesReadSince(pagesReadByDate, startDate);
  for (let page = portion.fromPage; page <= portion.toPage; page += 1) if (!read.has(page)) return false;
  return true;
}
