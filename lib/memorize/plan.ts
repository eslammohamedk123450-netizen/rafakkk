// منطق خطط الحفظ والمراجعة: دوال نقية بلا واجهة. الفواصل بين المراجعات ثابتة ومعلنة في الشاشة، وهي ترتيب للمراجعة وليست حكمًا شرعيًا.
export type MemorizeKind = "hadith" | "dhikr" | "quran";
export type MemorizeStatus = "learning" | "memorized";

export type MemorizeEntry = {
  id: string;
  kind: MemorizeKind;
  title: string;
  addedOn: string;
  stage: number;
  lastReviewed: string | null;
  nextDue: string;
  status: MemorizeStatus;
};

export type MemorizeReminders = {
  enabled: boolean;
  mode: "auto" | "manual";
  times: string[];
};

export type MemorizeState = {
  entries: Record<string, MemorizeEntry>;
  dailyNew: number;
  reminders: MemorizeReminders;
};

export const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14, 30] as const;
export const AUTO_REMINDER_TIMES = ["09:00", "19:00"] as const;
export const MAX_REMINDER_TIMES = 6;

export const DEFAULT_MEMORIZE_STATE: MemorizeState = {
  entries: {},
  dailyNew: 1,
  reminders: { enabled: false, mode: "auto", times: ["20:00"] },
};

const DAY_MS = 86_400_000;

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) + days * DAY_MS).toISOString().slice(0, 10);
}

export function isValidClock(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function entryId(kind: MemorizeKind, ref: string): string {
  return `${kind}:${ref}`;
}

export function quranRef(surah: number, from: number, to: number): string {
  return `${surah}:${from}-${to}`;
}

export function addEntry(state: MemorizeState, entry: { kind: MemorizeKind; ref: string; title: string }, today: string): MemorizeState {
  const id = entryId(entry.kind, entry.ref);
  if (state.entries[id]) return state;
  return {
    ...state,
    entries: {
      ...state.entries,
      [id]: { id, kind: entry.kind, title: entry.title, addedOn: today, stage: 0, lastReviewed: null, nextDue: today, status: "learning" },
    },
  };
}

export function removeEntry(state: MemorizeState, id: string): MemorizeState {
  if (!state.entries[id]) return state;
  const { [id]: _removed, ...rest } = state.entries;
  return { ...state, entries: rest };
}

// «راجعت وأتقنت»: ننتقل لمرحلة أبعد. «لم أتقن»: نرجع للمرحلة الأولى ونعيد غدًا.
export function markReviewed(state: MemorizeState, id: string, remembered: boolean, today: string): MemorizeState {
  const entry = state.entries[id];
  if (!entry) return state;
  // المرحلة n بعد الإتقان تعني أن المراجعة رقم n القادمة بعد فاصل n. بعد اجتياز آخر مراجعة يصير الحكم «محفوظ».
  const stage = remembered ? entry.stage + 1 : 0;
  const status: MemorizeStatus = remembered && stage > REVIEW_INTERVALS_DAYS.length ? "memorized" : "learning";
  const interval = REVIEW_INTERVALS_DAYS[Math.min(Math.max(stage, 1), REVIEW_INTERVALS_DAYS.length) - 1];
  const next: MemorizeEntry = {
    ...entry,
    stage,
    lastReviewed: today,
    status,
    nextDue: addDays(today, remembered ? interval : 1),
  };
  return { ...state, entries: { ...state.entries, [id]: next } };
}

export function dueEntries(state: MemorizeState, today: string): MemorizeEntry[] {
  return Object.values(state.entries)
    .filter((entry) => entry.status === "learning" && entry.nextDue <= today)
    .sort((a, b) => (a.nextDue === b.nextDue ? a.addedOn.localeCompare(b.addedOn) : a.nextDue.localeCompare(b.nextDue)));
}

// ما يُعرض اليوم: المراجعات المستحقة أولًا، ثم المواد الجديدة بحد أقصى dailyNew.
export function todayList(state: MemorizeState, today: string): { reviews: MemorizeEntry[]; fresh: MemorizeEntry[] } {
  const due = dueEntries(state, today);
  const fresh = due.filter((entry) => entry.lastReviewed === null).slice(0, Math.max(1, state.dailyNew));
  const reviews = due.filter((entry) => entry.lastReviewed !== null);
  return { reviews, fresh };
}

export function dueCountOn(state: MemorizeState, dateKey: string, today: string): number {
  return Object.values(state.entries).filter((entry) => {
    if (entry.status !== "learning") return false;
    const effective = entry.nextDue < today ? today : entry.nextDue;
    return effective === dateKey;
  }).length;
}

export function reminderTimes(reminders: MemorizeReminders): string[] {
  const raw = reminders.mode === "auto" ? [...AUTO_REMINDER_TIMES] : reminders.times;
  return [...new Set(raw.filter(isValidClock))].sort().slice(0, MAX_REMINDER_TIMES);
}

export function stageLabel(entry: MemorizeEntry): string {
  if (entry.status === "memorized") return "محفوظ";
  if (entry.lastReviewed === null) return "جديد";
  if (entry.stage === 0) return "للإعادة بعد تعثر";
  return `المراجعة القادمة ${Math.min(entry.stage, REVIEW_INTERVALS_DAYS.length)} من ${REVIEW_INTERVALS_DAYS.length}`;
}

export function summarize(state: MemorizeState) {
  const all = Object.values(state.entries);
  return {
    total: all.length,
    memorized: all.filter((e) => e.status === "memorized").length,
    learning: all.filter((e) => e.status === "learning").length,
  };
}
