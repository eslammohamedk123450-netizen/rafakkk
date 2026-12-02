// عداد قضاء الصلوات: دوال نقية. لكل صلاة عدد متبقٍّ يُنقَص عند القضاء، والتاريخ المتوقع للانتهاء
// يُحسب من مجموع المتبقي ومن عدد الصلوات التي ينوي قضاءها كل يوم.
export type QadaPrayer = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";
export const QADA_PRAYERS: QadaPrayer[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
export const MAX_QADA = 99999;
export const PACE_CHOICES = [1, 2, 3, 5, 10, 15, 20, 30];

export type QadaState = {
  initial: Record<QadaPrayer, number>;
  remaining: Record<QadaPrayer, number>;
  perDay: number;
  startedAt: string;
};

const zero = (): Record<QadaPrayer, number> => ({ fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 });

export const DEFAULT_QADA_STATE: QadaState = { initial: zero(), remaining: zero(), perDay: 5, startedAt: "" };

export function clampCount(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(MAX_QADA, Math.floor(n)));
}

export function sanitizeQada(raw: unknown): QadaState {
  const value = raw as Partial<QadaState> | undefined;
  const initial = zero();
  const remaining = zero();
  for (const p of QADA_PRAYERS) {
    initial[p] = clampCount(value?.initial?.[p]);
    remaining[p] = Math.min(clampCount(value?.remaining?.[p]), initial[p]);
  }
  const perDay = PACE_CHOICES.includes(Number(value?.perDay)) ? Number(value?.perDay) : DEFAULT_QADA_STATE.perDay;
  return { initial, remaining, perDay, startedAt: typeof value?.startedAt === "string" ? value.startedAt : "" };
}

/** يضبط العدد الفائت من كل صلاة، ويبدأ العد من جديد. */
export function setCounts(state: QadaState, counts: Partial<Record<QadaPrayer, number>>, dateKey: string): QadaState {
  const initial = zero();
  for (const p of QADA_PRAYERS) initial[p] = clampCount(counts[p]);
  return { ...state, initial, remaining: { ...initial }, startedAt: dateKey };
}

export function setPace(state: QadaState, perDay: number): QadaState {
  return PACE_CHOICES.includes(perDay) ? { ...state, perDay } : state;
}

export function decrement(state: QadaState, prayer: QadaPrayer, by = 1): QadaState {
  const next = Math.max(0, state.remaining[prayer] - by);
  return next === state.remaining[prayer] ? state : { ...state, remaining: { ...state.remaining, [prayer]: next } };
}

/** تراجع عن خطأ في التسجيل: لا يتجاوز العدد الأصلي. */
export function undo(state: QadaState, prayer: QadaPrayer, by = 1): QadaState {
  const next = Math.min(state.initial[prayer], state.remaining[prayer] + by);
  return next === state.remaining[prayer] ? state : { ...state, remaining: { ...state.remaining, [prayer]: next } };
}

export function totalRemaining(state: QadaState): number {
  return QADA_PRAYERS.reduce((sum, p) => sum + state.remaining[p], 0);
}

export function totalInitial(state: QadaState): number {
  return QADA_PRAYERS.reduce((sum, p) => sum + state.initial[p], 0);
}

export function totalDone(state: QadaState): number {
  return totalInitial(state) - totalRemaining(state);
}

/** عدد الأيام اللازمة بالوتيرة الحالية (اليوم نفسه يُحتسب يومًا). */
export function daysToFinish(state: QadaState): number {
  const left = totalRemaining(state);
  return left === 0 ? 0 : Math.ceil(left / state.perDay);
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) + days * 86_400_000).toISOString().slice(0, 10);
}

/** التاريخ المتوقع لآخر صلاة، بافتراض أنك تبدأ اليوم وتلتزم بالوتيرة؛ null إذا لا شيء متبقٍّ. */
export function expectedFinish(state: QadaState, todayKey: string): string | null {
  const days = daysToFinish(state);
  return days === 0 ? null : addDays(todayKey, days - 1);
}
