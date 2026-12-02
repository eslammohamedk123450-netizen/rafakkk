import { SCREENS } from "../search";
import type { PathStep } from "./data";

let cache: Map<string, string> | null = null;

function catalog(): Map<string, string> {
  if (cache) return cache;
  const map = new Map<string, string>();
  for (const screen of SCREENS) {
    for (const section of screen.sections) {
      for (const topic of section.topics ?? []) map.set(screen.route + ":" + section.id + ":" + topic.id, topic.title);
    }
  }
  cache = map;
  return map;
}

/** عنوان الدرس كما هو في التطبيق، أو undefined إذا لم يعد الدرس موجودًا. */
export function lessonTitle(step: PathStep): string | undefined {
  return catalog().get(step.route + ":" + step.section + ":" + step.topic);
}
