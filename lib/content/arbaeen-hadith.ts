// ربط درس الأربعين النووية بنص الحديث في مكتبة الحديث. النص يبقى في المكتبة وحدها ولا يتكرر هنا.
import { activeHadiths } from "./hadith-active";
import { HADITHS, type Hadith } from "./hadith-data";
import { ARBAEEN_SECTIONS } from "./arbaeen-sections";

export function arbaeenNumber(topicId: string): number | null {
  const match = /^arbaeen-(\d+)$/.exec(topicId);
  return match ? Number(match[1]) : null;
}

// نص الحديث المرقّم في المكتبة، أو undefined إن لم يكن له نص فيها.
export function getArbaeenHadith(topicId: string): Hadith | undefined {
  const n = arbaeenNumber(topicId);
  return n === null ? undefined : activeHadiths().find((hadith) => hadith.nawawi === n);
}

// مسار الدرس المبسط لحديث من الأربعين، أو null إن لم يكن له درس.
export function arbaeenLessonRoute(nawawi: number | undefined): { pathname: "/arbaeen"; params: { section: string; topic: string } } | null {
  if (!nawawi) return null;
  const topicId = "arbaeen-" + nawawi;
  const section = ARBAEEN_SECTIONS.find((s) => (s.topics ?? []).some((topic) => topic.id === topicId));
  return section ? { pathname: "/arbaeen", params: { section: section.id, topic: topicId } } : null;
}
