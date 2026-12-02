// درس اليوم: يختار درسًا واحدًا من كل محتوى التطبيق بشكل ثابت لكل يوم؛
// نفس اليوم (بمفتاح التاريخ المحلي) يعطي نفس الدرس دائمًا، ويتغير الدرس مع تغير اليوم.
// الفهرس مبني على سجل الشاشات نفسه الذي يستخدمه البحث، حتى يفتح الدرس من مكانه الأصلي.
import { effectiveScreens } from "./search";
import { packsVersion } from "./content-packs/registry";

export type DailyLesson = {
  route: string;
  sectionId: string;
  sectionTitle: string;
  topicId: string;
  title: string;
  icon: string;
  // مقتطف قصير من الدرس المبسط (نفس نص الموضوع في شاشته) ومرجع الدرس كما هو مكتوب في الموضوع.
  snippet: string;
  reference: string;
};

// عدّاد المواظبة: يُسجَّل اليوم حين يفتح المستخدم درس اليوم، ويستمر إن فتحه أمس أيضًا.
export type DailyLessonState = { lastDate: string | null; streak: number; best: number };
export const EMPTY_DAILY_LESSON_STATE: DailyLessonState = { lastDate: null, streak: 0, best: 0 };

function previousDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d - 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

/** الحالة بعد فتح درس اليوم في التاريخ المعطى. فتحه مرتين في اليوم نفسه لا يزيد العدّاد. */
export function markDailyLessonRead(state: DailyLessonState | undefined, dateKey: string): DailyLessonState {
  const prev = state ?? EMPTY_DAILY_LESSON_STATE;
  if (prev.lastDate === dateKey) return prev;
  const streak = prev.lastDate === previousDateKey(dateKey) ? prev.streak + 1 : 1;
  return { lastDate: dateKey, streak, best: Math.max(prev.best, streak) };
}

/** العدّاد المعروض اليوم: ينقطع إن فات يوم كامل بلا فتح. */
export function currentDailyStreak(state: DailyLessonState | undefined, dateKey: string): number {
  if (!state || !state.lastDate) return 0;
  return state.lastDate === dateKey || state.lastDate === previousDateKey(dateKey) ? state.streak : 0;
}

export function dailyLessonDone(state: DailyLessonState | undefined, dateKey: string): boolean {
  return state?.lastDate === dateKey;
}

function snippetOf(text: string, limit = 170): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length <= limit ? flat : flat.slice(0, limit).replace(/\s\S*$/, "") + "…";
}

let cache: DailyLesson[] | null = null;
let cacheVersion = -1;

export function buildDailyLessonCatalog(): DailyLesson[] {
  if (cache && cacheVersion === packsVersion()) return cache;
  const list: DailyLesson[] = [];
  for (const screen of effectiveScreens()) {
    for (const section of screen.sections) {
      for (const topic of section.topics ?? []) {
        list.push({
          route: screen.route,
          sectionId: section.id,
          sectionTitle: section.title,
          topicId: topic.id,
          title: topic.title,
          icon: topic.icon,
          snippet: snippetOf(topic.plainLesson.text),
          reference: topic.lesson.reference,
        });
      }
    }
  }
  cache = list;
  cacheVersion = packsVersion();
  return list;
}

function hashDateKey(dateKey: string): number {
  let h = 0;
  for (let i = 0; i < dateKey.length; i += 1) {
    h = (h * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getDailyLesson(dateKey: string): DailyLesson {
  const list = buildDailyLessonCatalog();
  return list[hashDateKey(dateKey) % list.length];
}
