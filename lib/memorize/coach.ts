// مدرب الحفظ: إخفاء الكلمات للاختبار الذاتي، وتقسيم وحدات القرآن إلى آيات للتكرار آية آية.
// دوال نقية بلا واجهة حتى تُختبر وحدها.

import { surahVerses } from "./content";
import { parseQuranRef, type Plan, type Unit } from "./plan";

export type MaskMode = "all" | "alternate";
export type MaskedWord = { word: string; hidden: boolean };

/**
 * يقسم النص إلى كلمات مع علم الإخفاء حسب النمط:
 * - all: يظهر أول كلمة فقط ويُخفى ما بعدها.
 * - alternate: يُخفى كل كلمة ثانية حتى يبقى للقارئ خيط يقوده.
 */
export function maskWords(text: string, mode: MaskMode): MaskedWord[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (mode === "all") return words.map((word, index) => ({ word, hidden: index > 0 }));
  return words.map((word, index) => ({ word, hidden: index % 2 === 1 }));
}

export type CoachAyah = { surah: number; ayah: number; text: string };

/** آيات وحدة من خطة قرآن (رقم السورة ورقم الآية ونصها)، أو null لغير خطط القرآن. */
export function ayahsOfUnit(plan: Plan, unit: Unit): CoachAyah[] | null {
  if (plan.kind !== "quran") return null;
  const ref = parseQuranRef(plan.ref);
  if (!ref) return null;
  const verses = surahVerses(ref.surah).slice(ref.from - 1 + unit.start, ref.from - 1 + unit.end + 1);
  return verses.map((v) => ({ surah: ref.surah, ayah: v.ayah, text: v.text }));
}

/** الهدف المقترح من تكرار كل آية في مدرب الحفظ. */
export const AYAH_REPEAT_TARGET = 10;
