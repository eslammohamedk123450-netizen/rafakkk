// ملاحظات التحديث من latest.json: منطق نقي بلا اعتماد على react-native.
import type { LatestInfo } from "./compare";

const MAX_NOTES = 30;

function clean(list: unknown): string[] {
  if (!Array.isArray(list)) return [];
  return list
    .filter((x): x is string => typeof x === "string")
    .map((x) => x.trim())
    .filter((x) => x.length > 0)
    .slice(0, MAX_NOTES);
}

/** يختار ملاحظات لغة التطبيق، ويرجع للأخرى إن كانت لغته فارغة. قائمة فارغة = لا ملاحظات (ملف قديم). */
export function pickNotes(latest: Pick<LatestInfo, "notes" | "notesEn"> | null | undefined, lang: string): string[] {
  const ar = clean(latest?.notes);
  const en = clean(latest?.notesEn);
  return lang === "en" ? (en.length ? en : ar) : ar.length ? ar : en;
}
