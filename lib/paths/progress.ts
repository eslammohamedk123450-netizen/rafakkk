// تقدّم المسارات: دوال نقية. اليوم المنجز يُحفظ برقمه (من ١)، والتقدم = عدد الأيام المنجزة من طول المسار.
export type PathProgress = { startedAt: string; done: number[] };
export type PathsState = { active: Record<string, PathProgress> };

export const DEFAULT_PATHS_STATE: PathsState = { active: {} };

/** يقرأ الحالة المحفوظة بحذر: يتجاهل أي مسار غير معروف ويصحح الأيام المنجزة. */
export function sanitizePaths(raw: unknown, lengths: Record<string, number>): PathsState {
  const out: PathsState = { active: {} };
  const active = (raw as PathsState | undefined)?.active;
  if (!active || typeof active !== "object") return out;
  for (const [id, value] of Object.entries(active)) {
    const total = lengths[id];
    if (!total || !value || typeof value !== "object") continue;
    const done = Array.isArray(value.done) ? value.done.filter((d) => Number.isInteger(d) && d >= 1 && d <= total) : [];
    out.active[id] = { startedAt: typeof value.startedAt === "string" ? value.startedAt : "", done: Array.from(new Set(done)).sort((a, b) => a - b) };
  }
  return out;
}

export function startPath(state: PathsState, id: string, dateKey: string): PathsState {
  if (state.active[id]) return state;
  return { active: { ...state.active, [id]: { startedAt: dateKey, done: [] } } };
}

export function resetPath(state: PathsState, id: string): PathsState {
  const next = { ...state.active };
  delete next[id];
  return { active: next };
}

export function toggleDay(state: PathsState, id: string, day: number, total: number): PathsState {
  const current = state.active[id];
  if (!current || day < 1 || day > total) return state;
  const done = current.done.includes(day) ? current.done.filter((d) => d !== day) : [...current.done, day].sort((a, b) => a - b);
  return { active: { ...state.active, [id]: { ...current, done } } };
}

export function doneCount(state: PathsState, id: string): number {
  return state.active[id]?.done.length ?? 0;
}

/** أول يوم لم يُنجَز بعد، أو null إذا اكتمل المسار. */
export function currentDay(state: PathsState, id: string, total: number): number | null {
  const entry = state.active[id];
  if (!entry) return 1;
  for (let day = 1; day <= total; day += 1) if (!entry.done.includes(day)) return day;
  return null;
}

export function isComplete(state: PathsState, id: string, total: number): boolean {
  return doneCount(state, id) >= total;
}
