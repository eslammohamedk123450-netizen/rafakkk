// دفتر الشكر والدعاء: يبقى على الجهاز فقط. دوال نقية بلا واجهة حتى تُختبر وحدها.
import { addDays } from "../memorize/plan";

export type JournalKind = "gratitude" | "dua";

export type JournalEntry = {
  id: string;
  kind: JournalKind;
  text: string;
  /** وقت الكتابة بصيغة ISO. */
  createdAt: string;
  /** تاريخ الكتابة بصيغة السنة-الشهر-اليوم بتوقيت المستخدم. */
  dateKey: string;
  /** للدعاء فقط: وقت أن سجّل صاحبه أنه رأى أثر الإجابة، أو null. */
  answeredAt?: string | null;
};

export type JournalReminder = {
  enabled: boolean;
  /** ٠ = الأحد ... ٦ = السبت. */
  weekday: number;
  time: string;
};

export type JournalState = { entries: JournalEntry[]; reminder: JournalReminder };

export const JOURNAL_MAX_LENGTH = 1000;
export const JOURNAL_MIN_REVISIT_DAYS = 7;
export const DEFAULT_JOURNAL: JournalState = {
  entries: [],
  reminder: { enabled: false, weekday: 5, time: "20:00" },
};

export function addEntry(
  state: JournalState,
  input: { kind: JournalKind; text: string; now: Date; dateKey: string; id: string },
): JournalState {
  const text = input.text.trim().slice(0, JOURNAL_MAX_LENGTH);
  if (!text) return state;
  const entry: JournalEntry = { id: input.id, kind: input.kind, text, createdAt: input.now.toISOString(), dateKey: input.dateKey, answeredAt: null };
  return { ...state, entries: [entry, ...state.entries] };
}

export function removeEntry(state: JournalState, id: string): JournalState {
  return { ...state, entries: state.entries.filter((entry) => entry.id !== id) };
}

export function toggleAnswered(state: JournalState, id: string, now: Date): JournalState {
  return {
    ...state,
    entries: state.entries.map((entry) =>
      entry.id !== id || entry.kind !== "dua" ? entry : { ...entry, answeredAt: entry.answeredAt ? null : now.toISOString() },
    ),
  };
}

function hash(text: string) {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

function daysBetween(fromKey: string, toKey: string) {
  const [fy, fm, fd] = fromKey.split("-").map(Number);
  const [ty, tm, td] = toKey.split("-").map(Number);
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000);
}

/**
 * مدخل قديم يُعرض للمراجعة اليوم: مضى عليه سبعة أيام على الأقل، والاختيار ثابت طوال اليوم.
 * تُفضَّل الأدعية التي لم يُسجَّل أثر إجابتها بعد، ثم يُكمَّل بغيرها.
 */
export function pickRevisit(entries: JournalEntry[], todayKey: string): JournalEntry | null {
  const old = entries.filter((entry) => daysBetween(entry.dateKey, todayKey) >= JOURNAL_MIN_REVISIT_DAYS);
  if (old.length === 0) return null;
  const waiting = old.filter((entry) => entry.kind === "dua" && !entry.answeredAt);
  const pool = waiting.length > 0 ? waiting : old;
  return pool[hash(todayKey) % pool.length];
}

export function journalCounts(entries: JournalEntry[]) {
  return {
    gratitude: entries.filter((entry) => entry.kind === "gratitude").length,
    dua: entries.filter((entry) => entry.kind === "dua").length,
    answered: entries.filter((entry) => entry.kind === "dua" && entry.answeredAt).length,
  };
}

function weekdayOf(dateKey: string) {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/** تواريخ تذكير المراجعة القادمة (من اليوم إن لم يفت وقته) في اليوم الأسبوعي المختار. */
export function reminderDates(todayKey: string, weekday: number, count: number): string[] {
  const ahead = (weekday - weekdayOf(todayKey) + 7) % 7;
  return Array.from({ length: count }, (_, i) => addDays(todayKey, ahead + i * 7));
}
