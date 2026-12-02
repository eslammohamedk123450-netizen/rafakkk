// روتين المسلم اليومي: دوال نقية.
// العادات العشر مأخوذة من الأدلة الموثقة في lib/routine/lesson.ts (آيات من مصحف التطبيق
// وأحاديث من صحيح البخاري على sunnah.com). الإنجاز يُحفظ لكل يوم ميلادي (yyyy-mm-dd)
// كقائمة بمعرّفات العادات المنجزة في ذلك اليوم.

export type RoutineItemId =
  | "prayers"
  | "morningAdhkar"
  | "duha"
  | "quranWird"
  | "salawat"
  | "istighfar"
  | "sadaqa"
  | "kindness"
  | "eveningAdhkar"
  | "sleepAdhkar";

/** ترتيب العادات على سير اليوم. */
export const ROUTINE_ITEMS: RoutineItemId[] = [
  "prayers",
  "morningAdhkar",
  "duha",
  "quranWird",
  "salawat",
  "istighfar",
  "sadaqa",
  "kindness",
  "eveningAdhkar",
  "sleepAdhkar",
];

export type RoutineState = { days: Record<string, RoutineItemId[]> };

export const DEFAULT_ROUTINE_STATE: RoutineState = { days: {} };

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 86_400_000;

const ITEM_SET = new Set<string>(ROUTINE_ITEMS);

export function sanitizeRoutine(value: unknown): RoutineState {
  if (typeof value !== "object" || value === null) return DEFAULT_ROUTINE_STATE;
  const daysIn = (value as { days?: unknown }).days;
  if (typeof daysIn !== "object" || daysIn === null || Array.isArray(daysIn)) return DEFAULT_ROUTINE_STATE;
  const days: Record<string, RoutineItemId[]> = {};
  for (const [key, list] of Object.entries(daysIn as Record<string, unknown>)) {
    if (!DATE_RE.test(key) || !Array.isArray(list)) continue;
    const clean = Array.from(new Set(list.filter((id): id is RoutineItemId => typeof id === "string" && ITEM_SET.has(id))));
    if (clean.length) days[key] = clean;
  }
  return { days };
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) + days * DAY_MS).toISOString().slice(0, 10);
}

/** آخر n أيام منتهية بيوم dateKey (الأقدم أولًا). */
export function lastNDays(dateKey: string, n: number): string[] {
  return Array.from({ length: n }, (_, i) => addDays(dateKey, i - (n - 1)));
}

export function doneOn(state: RoutineState, dateKey: string): RoutineItemId[] {
  return state.days[dateKey] ?? [];
}

export function isDone(state: RoutineState, dateKey: string, id: RoutineItemId): boolean {
  return doneOn(state, dateKey).includes(id);
}

export function toggleItem(state: RoutineState, dateKey: string, id: RoutineItemId): RoutineState {
  const current = doneOn(state, dateKey);
  const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
  const days = { ...state.days };
  if (next.length) days[dateKey] = next;
  else delete days[dateKey];
  return { days };
}

export function doneCount(state: RoutineState, dateKey: string): number {
  return doneOn(state, dateKey).length;
}

/** اليوم المكتمل هو ما أُنجزت فيه العادات العشر كلها. */
export function isComplete(state: RoutineState, dateKey: string): boolean {
  return doneCount(state, dateKey) === ROUTINE_ITEMS.length;
}

/** عدد الأيام المكتملة المتتالية المنتهية بيوم dateKey (يحسب dateKey نفسه إن كان مكتملًا). */
export function completeStreakEndingAt(state: RoutineState, dateKey: string): number {
  let streak = 0;
  let key = dateKey;
  while (isComplete(state, key)) {
    streak += 1;
    key = addDays(key, -1);
  }
  return streak;
}
