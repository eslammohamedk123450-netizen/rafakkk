// درس اليوم: يختار درسًا واحدًا من كل محتوى التطبيق بشكل ثابت لكل يوم؛
// نفس اليوم (بمفتاح التاريخ المحلي) يعطي نفس الدرس دائمًا، ويتغير الدرس مع تغير اليوم.
// الفهرس مبني على سجل الشاشات نفسه الذي يستخدمه البحث، حتى يفتح الدرس من مكانه الأصلي.
import { SCREENS } from "./search";

export type DailyLesson = {
  route: string;
  sectionId: string;
  sectionTitle: string;
  topicId: string;
  title: string;
  icon: string;
};

let cache: DailyLesson[] | null = null;

export function buildDailyLessonCatalog(): DailyLesson[] {
  if (cache) return cache;
  const list: DailyLesson[] = [];
  for (const screen of SCREENS) {
    for (const section of screen.sections) {
      for (const topic of section.topics ?? []) {
        list.push({
          route: screen.route,
          sectionId: section.id,
          sectionTitle: section.title,
          topicId: topic.id,
          title: topic.title,
          icon: topic.icon,
        });
      }
    }
  }
  cache = list;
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
