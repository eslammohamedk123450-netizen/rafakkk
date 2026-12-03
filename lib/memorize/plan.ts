import { getLang } from "../i18n/core";
// خطط الحفظ: كل مادة تُحوَّل تلقائيًا إلى سلسلة وحدات (اليوم الأول، الثاني...) ثم مراجعة كاملة. دوال نقية بلا واجهة.
export type MemorizeKind = "hadith" | "dhikr" | "quran";

// المراجعة المتباعدة: بعد إتمام الخطة ومراجعتها الكاملة تُبرمج مراجعات على فترات متزايدة لتثبيت الحفظ.
export const SPACED_REVIEW_STEPS = [1, 3, 7, 14, 30] as const;

export type SpacedReviewState = {
  /** رقم المراجعة القادمة (٠ = أول مراجعة متباعدة). */
  step: number;
  /** تاريخ المراجعة القادمة بصيغة السنة-الشهر-اليوم. */
  nextDate: string;
  /** تواريخ المراجعات المتباعدة المنجزة. */
  doneDates: string[];
};

export type Plan = {
  id: string;
  kind: MemorizeKind;
  ref: string;
  title: string;
  startDate: string;
  stepDays: number;
  chunk: number;
  total: number;
  done: number[];
  reciter: string;
  /** مراجعات متباعدة مبرمجة بعد إتمام الخطة، أو null بعد انتهائها كلها. */
  spaced?: SpacedReviewState | null;
  /** صحيح إذا أتم المستخدم دورة المراجعات المتباعدة كاملة. */
  spacedFinished?: boolean;
  /** تسجيلات التسميع (من الحفظ دون النظر): كل تسجيل لوحدة في تاريخ ونتيجة. */
  recitations?: Recitation[];
};

export type RecitationResult = "clean" | "hesitant" | "redo";
export type Recitation = { unit: number; date: string; result: RecitationResult };

export type MemorizeReminders = { enabled: boolean; mode: "auto" | "manual"; times: string[] };
export type MemorizeState = { plans: Plan[]; reminders: MemorizeReminders };

export type Unit = { index: number; kind: "learn" | "review"; start: number; end: number; title: string };

export const AUTO_REMINDER_TIMES = ["09:00", "19:00"] as const;
export const MAX_REMINDER_TIMES = 6;
export const MAX_UNITS = 60;
export const STEP_CHOICES = [1, 2, 3, 7] as const;
export const DEFAULT_CHUNK: Record<MemorizeKind, number> = { quran: 3, hadith: 6, dhikr: 8 };
export const CHUNK_CHOICES: Record<MemorizeKind, number[]> = { quran: [1, 2, 3, 5, 7, 10, 15, 20, 30, 50], hadith: [4, 6, 8, 12], dhikr: [4, 6, 8, 12] };
export const MAX_QURAN_VERSES = 300;
export const RECITATION_LABEL: Record<RecitationResult, string> = { clean: "سمّعت بلا خطأ", hesitant: "سمّعت مع تعثر", redo: "أحتاج إلى إعادة الحفظ" };

export const DEFAULT_MEMORIZE_STATE: MemorizeState = { plans: [], reminders: { enabled: false, mode: "auto", times: ["20:30"] } };

const DAY_MS = 86_400_000;
const DIGITS = "٠١٢٣٤٥٦٧٨٩";
const ORDINALS = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر", "الثالث عشر", "الرابع عشر", "الخامس عشر", "السادس عشر", "السابع عشر", "الثامن عشر", "التاسع عشر", "العشرون"];

export function arabicDigits(n: number): string {
  if (getLang() === "en") return String(n);
  return String(n).replace(/\d/g, (d) => DIGITS[Number(d)]);
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) + days * DAY_MS).toISOString().slice(0, 10);
}

export function isValidClock(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function quranRef(surah: number, from: number, to: number): string {
  return `${surah}:${from}-${to}`;
}

export function parseQuranRef(ref: string): { surah: number; from: number; to: number } | null {
  const m = /^(\d+):(\d+)-(\d+)$/.exec(ref);
  return m ? { surah: Number(m[1]), from: Number(m[2]), to: Number(m[3]) } : null;
}

export function defaultChunk(kind: MemorizeKind, total: number): number {
  return Math.max(1, Math.min(Math.max(DEFAULT_CHUNK[kind], Math.ceil(total / MAX_UNITS)), total));
}

/** الكمية اليومية التي توزع المجموع على عدد الأيام المطلوب (تقريبًا، فقد يقل العدد الفعلي عن المطلوب). */
export function chunkForDays(total: number, days: number): number {
  const t = Math.max(1, Math.floor(total));
  const d = Math.max(1, Math.floor(days));
  return Math.max(1, Math.min(t, Math.ceil(t / d)));
}

/** عدد أيام التعلم الفعلي لكمية يومية معينة. */
export function daysForChunk(total: number, chunk: number): number {
  return Math.ceil(Math.max(1, total) / Math.max(1, chunk));
}

export function createPlan(input: { kind: MemorizeKind; ref: string; title: string; total: number; chunk?: number }, today: string, id?: string): Plan {
  const total = Math.max(1, Math.floor(input.total));
  return {
    id: id ?? `${input.kind}:${input.ref}:${today}`,
    kind: input.kind,
    ref: input.ref,
    title: input.title,
    startDate: today,
    stepDays: 1,
    chunk: input.chunk ? Math.max(1, Math.min(Math.floor(input.chunk), total)) : defaultChunk(input.kind, total),
    total,
    done: [],
    reciter: "Alafasy_128kbps",
  };
}

export function learnCount(plan: Plan): number {
  return Math.ceil(plan.total / plan.chunk);
}

export function unitTitle(index: number): string {
  return `اليوم ${ORDINALS[index] ?? arabicDigits(index + 1)}`;
}

export function unitsOf(plan: Plan): Unit[] {
  const n = learnCount(plan);
  const units: Unit[] = [];
  for (let i = 0; i < n; i++) {
    units.push({ index: i, kind: "learn", start: i * plan.chunk, end: Math.min(plan.total, (i + 1) * plan.chunk) - 1, title: unitTitle(i) });
  }
  units.push({ index: n, kind: "review", start: 0, end: plan.total - 1, title: "المراجعة الكاملة" });
  return units;
}

export function unitDate(plan: Plan, index: number): string {
  return addDays(plan.startDate, index * plan.stepDays);
}

export function isDone(plan: Plan, index: number): boolean {
  return plan.done.includes(index);
}

export function nextUnitIndex(plan: Plan): number | null {
  const count = unitsOf(plan).length;
  for (let i = 0; i < count; i++) if (!plan.done.includes(i)) return i;
  return null;
}

export function isComplete(plan: Plan): boolean {
  return nextUnitIndex(plan) === null;
}

export function progress(plan: Plan): { done: number; total: number } {
  return { done: unitsOf(plan).filter((u) => plan.done.includes(u.index)).length, total: unitsOf(plan).length };
}

export function markDone(plan: Plan, index: number): Plan {
  if (index < 0 || index >= unitsOf(plan).length || plan.done.includes(index)) return plan;
  return { ...plan, done: [...plan.done, index].sort((a, b) => a - b) };
}

export function unmarkDone(plan: Plan, index: number): Plan {
  return plan.done.includes(index) ? { ...plan, done: plan.done.filter((i) => i !== index) } : plan;
}

// تغيير حجم الوحدة يحافظ على ما حُفظ فعلًا: نحسب المقدار المحفوظ المتصل من البداية ونعيد توزيعه على الحجم الجديد.
export function setChunk(plan: Plan, chunk: number): Plan {
  const next = Math.max(1, Math.min(Math.floor(chunk), plan.total));
  if (next === plan.chunk) return plan;
  let contiguous = 0;
  while (contiguous < learnCount(plan) && plan.done.includes(contiguous)) contiguous++;
  const memorized = Math.min(plan.total, contiguous * plan.chunk);
  const k = memorized >= plan.total ? Math.ceil(plan.total / next) : Math.floor(memorized / next);
  const reviewDone = plan.done.includes(learnCount(plan));
  const done = Array.from({ length: k }, (_, i) => i);
  const updated: Plan = { ...plan, chunk: next, done };
  if (reviewDone && memorized >= plan.total) updated.done = [...done, Math.ceil(plan.total / next)];
  return updated;
}

export function setStepDays(plan: Plan, days: number): Plan {
  return STEP_CHOICES.includes(days as (typeof STEP_CHOICES)[number]) ? { ...plan, stepDays: days } : plan;
}

export function renamePlan(plan: Plan, title: string): Plan {
  const t = title.trim();
  return t ? { ...plan, title: t } : plan;
}

export function upsertPlan(plans: Plan[], plan: Plan): Plan[] {
  return plans.some((p) => p.id === plan.id) ? plans.map((p) => (p.id === plan.id ? plan : p)) : [...plans, plan];
}

export function removePlan(plans: Plan[], id: string): Plan[] {
  return plans.filter((p) => p.id !== id);
}

export function hasPlanFor(plans: Plan[], kind: MemorizeKind, ref: string): boolean {
  return plans.some((p) => p.kind === kind && p.ref === ref && !isComplete(p));
}

/** تبدأ المراجعات المتباعدة بعد إتمام الخطة: أول مراجعة بعد يوم واحد. */
export function startSpacedReview(today: string): SpacedReviewState {
  return { step: 0, nextDate: addDays(today, SPACED_REVIEW_STEPS[0]), doneDates: [] };
}

/** تستحق المراجعة المتباعدة في تاريخها أو بعده إذا فاتت. */
export function isSpacedReviewDue(plan: Plan, today: string): boolean {
  return Boolean(plan.spaced && plan.spaced.nextDate <= today);
}

/** تسجيل مراجعة متباعدة: ينقل الخطة إلى الفترة التالية، وينهي الدورة بعد آخر فترة. */
export function advanceSpacedReview(plan: Plan, today: string): Plan {
  if (!plan.spaced) return plan;
  const step = plan.spaced.step + 1;
  const doneDates = [...plan.spaced.doneDates, today];
  if (step >= SPACED_REVIEW_STEPS.length) return { ...plan, spaced: null, spacedFinished: true };
  return { ...plan, spaced: { step, nextDate: addDays(today, SPACED_REVIEW_STEPS[step]), doneDates } };
}

/** وحدة المراجعة الكاملة (آخر وحدة) حين تستحق مراجعة متباعدة. */
export function spacedReviewUnit(plan: Plan): Unit {
  const units = unitsOf(plan);
  return units[units.length - 1];
}

// ما يستحق اليوم: وحدة كل خطة غير مكتملة تاريخها اليوم أو قبله، وكل مراجعة متباعدة حان وقتها.
export function dueToday(plans: Plan[], today: string): { plan: Plan; unit: Unit }[] {
  const out: { plan: Plan; unit: Unit }[] = [];
  for (const plan of plans) {
    const i = nextUnitIndex(plan);
    if (i === null) {
      if (isSpacedReviewDue(plan, today)) out.push({ plan, unit: spacedReviewUnit(plan) });
      continue;
    }
    if (unitDate(plan, i) > today) continue;
    out.push({ plan, unit: unitsOf(plan)[i] });
  }
  return out;
}

export function dueCountOn(plans: Plan[], dateKey: string, today: string): number {
  let count = 0;
  for (const plan of plans) {
    const next = nextUnitIndex(plan);
    if (next === null) {
      if (plan.spaced && plan.spaced.nextDate === dateKey) count++;
      continue;
    }
    const units = unitsOf(plan);
    const hit = units.some((u) => {
      if (plan.done.includes(u.index)) return false;
      const d = u.index === next && unitDate(plan, u.index) < today ? today : unitDate(plan, u.index);
      return d === dateKey;
    });
    if (hit) count++;
  }
  return count;
}

export function reminderTimes(reminders: MemorizeReminders): string[] {
  const raw = reminders.mode === "auto" ? [...AUTO_REMINDER_TIMES] : reminders.times;
  return [...new Set(raw.filter(isValidClock))].sort().slice(0, MAX_REMINDER_TIMES);
}

// ---- التسميع: تسجيل بسيط بعد كل وحدة. الافتراضي: ثلاث نتائج، وما كانت نتيجته «إعادة» يعود إلى قائمة ما يحتاج تسميعًا.
export function recitationsOf(plan: Plan): Recitation[] {
  return Array.isArray(plan.recitations) ? plan.recitations.filter((r) => r && Number.isInteger(r.unit) && typeof r.date === "string" && (r.result === "clean" || r.result === "hesitant" || r.result === "redo")) : [];
}

export function addRecitation(plan: Plan, unit: number, result: RecitationResult, today: string): Plan {
  if (unit < 0 || unit >= unitsOf(plan).length) return plan;
  const kept = recitationsOf(plan).filter((r) => !(r.unit === unit && r.date === today));
  return { ...plan, recitations: [...kept, { unit, date: today, result }] };
}

/** آخر نتيجة تسميع لكل وحدة. */
export function lastRecitation(plan: Plan, unit: number): Recitation | null {
  const list = recitationsOf(plan).filter((r) => r.unit === unit);
  return list.length ? list.reduce((a, b) => (b.date >= a.date ? b : a)) : null;
}

/** وحدات تم حفظها ولم تُسمَّع بعد، أو آخر تسميع لها كان «إعادة»، أو «تعثر» وقد مضى عليه ثلاثة أيام. */
export function recitationDue(plan: Plan, today: string): number[] {
  const out: number[] = [];
  for (const u of unitsOf(plan)) {
    if (u.kind !== "learn" || !plan.done.includes(u.index)) continue;
    const last = lastRecitation(plan, u.index);
    if (!last || last.result === "redo" || (last.result === "hesitant" && addDays(last.date, 3) <= today)) out.push(u.index);
  }
  return out;
}

export function recitationStats(plan: Plan): { total: number; clean: number; hesitant: number; redo: number } {
  const list = recitationsOf(plan);
  return { total: list.length, clean: list.filter((r) => r.result === "clean").length, hesitant: list.filter((r) => r.result === "hesitant").length, redo: list.filter((r) => r.result === "redo").length };
}
