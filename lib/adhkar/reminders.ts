// تذكيرات عدّاد الأذكار اليومي: تفضيلات وتخطيط نقي.
// الجدولة نفسها (محلية بالكامل على الجهاز) في lib/notifications/adhkar.ts.

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
export const ADHKAR_REMINDER_MAX_TIMES = 3;
/** مواعيد مقترحة يختار منها المستخدم. */
export const ADHKAR_REMINDER_PRESETS = ["07:00", "08:00", "13:00", "17:00", "18:00", "21:00", "22:00"] as const;

export type AdhkarReminderPrefs = { enabled: boolean; times: string[] };

export const DEFAULT_ADHKAR_REMINDERS: AdhkarReminderPrefs = { enabled: false, times: ["08:00"] };

export function sanitizeAdhkarReminders(value: unknown): AdhkarReminderPrefs {
  if (typeof value !== "object" || value === null) return DEFAULT_ADHKAR_REMINDERS;
  const v = value as { enabled?: unknown; times?: unknown };
  const times = Array.isArray(v.times)
    ? Array.from(new Set(v.times.filter((t): t is string => typeof t === "string" && TIME_RE.test(t)))).slice(0, ADHKAR_REMINDER_MAX_TIMES)
    : DEFAULT_ADHKAR_REMINDERS.times;
  return { enabled: v.enabled === true && times.length > 0, times: times.length ? times : DEFAULT_ADHKAR_REMINDERS.times };
}

type GoalLike = { id: string; target: number };

/** عدد أهداف اليوم غير المكتملة. */
export function undoneGoalsCount(goals: GoalLike[], counts: Record<string, number>): number {
  return goals.filter((g) => (counts[g.id] ?? 0) < g.target).length;
}

export type AdhkarReminderPlanItem = { dateKey: string; time: string; undone: number };

/**
 * تذكيرات اليوم والغد: اليوم فقط إن بقيت أهداف غير منجزة، والغد دائمًا
 * (تصفّر العدّادات مع اليوم الجديد). إسقاط المواعيد الفائتة يتم عند الجدولة.
 */
export function planAdhkarReminders(input: {
  prefs: AdhkarReminderPrefs;
  goals: GoalLike[];
  countsToday: Record<string, number>;
  todayKey: string;
  tomorrowKey: string;
}): AdhkarReminderPlanItem[] {
  if (!input.prefs.enabled || input.prefs.times.length === 0 || input.goals.length === 0) return [];
  const out: AdhkarReminderPlanItem[] = [];
  const undoneToday = undoneGoalsCount(input.goals, input.countsToday);
  for (const time of input.prefs.times) {
    if (undoneToday > 0) out.push({ dateKey: input.todayKey, time, undone: undoneToday });
    out.push({ dateKey: input.tomorrowKey, time, undone: input.goals.length });
  }
  return out;
}
