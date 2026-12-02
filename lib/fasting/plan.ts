// متتبع الصيام: دوال نقية. الأيام المستحبة تُحسب من التقويم الهجري الموجود في التطبيق (أم القرى)،
// والتقدم يُحفظ كقائمة تواريخ ميلادية (yyyy-mm-dd) للأيام التي صامها المستخدم.
import { gregorianToHijri } from "../hijri/umalqura";

export type FastKind = "monThu" | "white" | "arafah" | "ashura" | "shawwal";
export const FAST_KINDS: FastKind[] = ["monThu", "white", "arafah", "ashura", "shawwal"];

export type FastingReminders = { enabled: boolean; time: string; kinds: Record<FastKind, boolean> };
export type FastingState = { days: string[]; reminders: FastingReminders };

export const DEFAULT_FASTING_STATE: FastingState = {
  days: [],
  reminders: { enabled: false, time: "20:00", kinds: { monThu: true, white: true, arafah: true, ashura: true, shawwal: true } },
};

export const REMINDER_TIMES = ["19:00", "20:00", "21:00", "22:00"];
export const SHAWWAL_TARGET = 6;
const DAY_MS = 86_400_000;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) + days * DAY_MS).toISOString().slice(0, 10);
}

/** 0 = الأحد ... 6 = السبت */
export function weekdayOf(dateKey: string): number {
  return new Date(dateKey + "T00:00:00Z").getUTCDay();
}

/** أيام لا يُقترح فيها صيام التطوع في المتتبع: رمضان، وعيد الفطر، وعيد الأضحى وأيام التشريق. */
export function isNoSuggestionDay(month: number, day: number): boolean {
  if (month === 9) return true;
  if (month === 10 && day === 1) return true;
  if (month === 12 && day >= 10 && day <= 13) return true;
  return false;
}

/** الأيام المستحبة في هذا التاريخ ضمن الأنواع المفعّلة. */
export function suggestionsOn(dateKey: string, enabled: Record<FastKind, boolean> = DEFAULT_FASTING_STATE.reminders.kinds): FastKind[] {
  const h = gregorianToHijri(dateKey);
  if (h && isNoSuggestionDay(h.month, h.day)) return [];
  const out: FastKind[] = [];
  const wd = weekdayOf(dateKey);
  if (enabled.monThu && (wd === 1 || wd === 4)) out.push("monThu");
  if (h) {
    if (enabled.white && h.day >= 13 && h.day <= 15) out.push("white");
    if (enabled.arafah && h.month === 12 && h.day === 9) out.push("arafah");
    if (enabled.ashura && h.month === 1 && h.day === 10) out.push("ashura");
    if (enabled.shawwal && h.month === 10 && h.day >= 2) out.push("shawwal");
  }
  return out;
}

export type UpcomingFast = { dateKey: string; kinds: FastKind[] };

export function upcomingFasts(fromKey: string, days: number, enabled?: Record<FastKind, boolean>): UpcomingFast[] {
  const out: UpcomingFast[] = [];
  for (let i = 0; i < days; i += 1) {
    const dateKey = addDays(fromKey, i);
    const kinds = suggestionsOn(dateKey, enabled);
    if (kinds.length) out.push({ dateKey, kinds });
  }
  return out;
}

export function isFasted(state: FastingState, dateKey: string): boolean {
  return state.days.includes(dateKey);
}

export function toggleFast(state: FastingState, dateKey: string): FastingState {
  if (!DATE_RE.test(dateKey)) return state;
  const days = state.days.includes(dateKey) ? state.days.filter((d) => d !== dateKey) : [...state.days, dateKey].sort();
  return { ...state, days };
}

export function countGregorianYear(state: FastingState, year: number): number {
  return state.days.filter((d) => d.startsWith(String(year) + "-")).length;
}

export function countHijriYear(state: FastingState, hijriYear: number): number {
  return state.days.filter((d) => gregorianToHijri(d)?.year === hijriYear).length;
}

/** عدد الأيام التي صامها في شوال من السنة الهجرية المعطاة (بعد يوم العيد). */
export function shawwalCount(state: FastingState, hijriYear: number): number {
  return state.days.filter((d) => {
    const h = gregorianToHijri(d);
    return h !== null && h.year === hijriYear && h.month === 10 && h.day >= 2;
  }).length;
}

export function sanitizeFasting(raw: unknown): FastingState {
  const value = raw as Partial<FastingState> | undefined;
  const days = Array.isArray(value?.days)
    ? Array.from(new Set(value!.days.filter((d): d is string => typeof d === "string" && DATE_RE.test(d)))).sort()
    : [];
  const r = value?.reminders;
  const time = typeof r?.time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(r.time) ? r.time : DEFAULT_FASTING_STATE.reminders.time;
  const kinds = { ...DEFAULT_FASTING_STATE.reminders.kinds };
  for (const kind of FAST_KINDS) if (typeof r?.kinds?.[kind] === "boolean") kinds[kind] = r.kinds[kind];
  return { days, reminders: { enabled: r?.enabled === true, time, kinds } };
}

/** تذكيرات المساء السابق للأيام المستحبة التي لم يُسجَّل صيامها بعد. */
export function reminderPlan(state: FastingState, todayKey: string, horizonDays = 14): { fastDate: string; remindOn: string; kinds: FastKind[] }[] {
  if (!state.reminders.enabled) return [];
  const out: { fastDate: string; remindOn: string; kinds: FastKind[] }[] = [];
  for (let i = 0; i <= horizonDays; i += 1) {
    const fastDate = addDays(todayKey, i);
    if (isFasted(state, fastDate)) continue;
    const kinds = suggestionsOn(fastDate, state.reminders.kinds);
    if (kinds.length) out.push({ fastDate, remindOn: addDays(fastDate, -1), kinds });
  }
  return out;
}
