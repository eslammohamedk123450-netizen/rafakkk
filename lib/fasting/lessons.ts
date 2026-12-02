import { SCREENS } from "../search";
import type { FastKind } from "./plan";

// الدرس أولًا: كل نوع من الصيام له درسه في قسم الصيام، والمتتبع يقرأ ملخصه منه مباشرة ويفتحه بدل نسخه.
export const FAST_LESSON_REFS: Record<FastKind, { route: string; section: string; topic: string }> = {
  monThu: { route: "/ramadan", section: "ram-nafl", topic: "ithnayn-khamis" },
  white: { route: "/ramadan", section: "ram-nafl", topic: "white-days" },
  arafah: { route: "/ramadan", section: "ram-nafl", topic: "arafah" },
  ashura: { route: "/ramadan", section: "ram-nafl", topic: "ashura" },
  shawwal: { route: "/ramadan", section: "ram-nafl", topic: "shawwal" },
};

export const QADA_LESSON_REF = { route: "/problems", section: "problems", topic: "missed-prayer" };

type Ref = { route: string; section: string; topic: string };

function findTopic(ref: Ref) {
  const screen = SCREENS.find((s) => s.route === ref.route);
  const section = screen?.sections.find((s) => s.id === ref.section);
  return section?.topics?.find((t) => t.id === ref.topic);
}

export function lessonTitleOf(ref: Ref): string {
  return findTopic(ref)?.title ?? "";
}

/** أول فقرة من «الدرس» المبسط كما هو في التطبيق. */
export function lessonSummary(ref: Ref): string {
  const topic = findTopic(ref);
  if (!topic) return "";
  return topic.plainLesson.text.split("\n\n")[0].trim();
}

/** نص الجواب ومرجعه (فتوى) للدرس إن كان فيه جواب مفصل. */
export function lessonAnswer(ref: Ref): { text: string; reference: string } {
  const topic = findTopic(ref);
  if (!topic) return { text: "", reference: "" };
  return { text: topic.lesson.text.split("\n\n")[0].trim(), reference: topic.lesson.reference };
}
