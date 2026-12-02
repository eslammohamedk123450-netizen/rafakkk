// بحث الكلمات في المصحف: يطابق النص المحلي نفسه بعد تجريد التشكيل وتوحيد صور الألف والياء والهاء،
// فمن كتب «الرحمن» أو «الرحمـٰن» وجد الآيات نفسها. لا يحتاج إلى اتصال.
import { normalizeArabic } from "../library/normalize";
import { getQuranPage, QURAN_PAGE_COUNT, type QuranVerse } from "./index";

export type QuranSearchHit = { page: number; surah: number; ayah: number; text: string };

type Indexed = { page: number; surah: number; ayah: number; norm: string };

// رسم المصحف يكتب الألف الوسطى ألفًا خنجرية (الصٰبرين) أو واوًا بعدها ألف خنجرية (الصلوٰة)، والمستخدم يكتب
// «الصابرين» و«الصلاة»؛ لذلك نوحّد الجهتين: الواو الخنجرية تصير ألفًا ثم تُحذف الألف الوسطى من النص والاستعلام معًا.
export function normalizeQuranQuery(text: string): string {
  return normalizeArabic(text.replace(/\u0648\u0670/g, "ا"))
    .replace(/(^|\s)ا|ا/g, (match, lead) => (lead !== undefined ? match : ""))
    .replace(/\u0671/g, "ا")
    .replace(/[\u0610-\u061A\u06DF-\u06E8\u06EA-\u06ED\u08D3-\u08FF]/g, "")
    .replace(/\u0640/g, "")
    .replace(/[ؤئ]/g, (c) => (c === "ؤ" ? "و" : "ي"))
    .replace(/\s+/g, " ")
    .trim();
}

let index: Indexed[] | null = null;
function getIndex(): Indexed[] {
  if (index) return index;
  const list: Indexed[] = [];
  for (let page = 1; page <= QURAN_PAGE_COUNT; page += 1) {
    for (const verse of getQuranPage(page)) {
      list.push({ page, surah: verse.surah, ayah: verse.ayah, norm: normalizeQuranQuery(verse.text) });
    }
  }
  index = list;
  return list;
}

export const QURAN_SEARCH_MIN_CHARS = 2;

/** كل كلمات البحث يجب أن تظهر في الآية (مطابقة جزء من كلمة). النتائج بترتيب المصحف. */
export function searchQuran(query: string, limit = 60): { total: number; hits: QuranSearchHit[] } {
  const words = normalizeQuranQuery(query).split(" ").filter(Boolean);
  if (words.length === 0 || words.join("").length < QURAN_SEARCH_MIN_CHARS) return { total: 0, hits: [] };
  const matches = getIndex().filter((entry) => words.every((word) => entry.norm.includes(word)));
  const pageCache = new Map<number, QuranVerse[]>();
  const hits = matches.slice(0, limit).map((entry) => {
    if (!pageCache.has(entry.page)) pageCache.set(entry.page, getQuranPage(entry.page));
    const verse = pageCache.get(entry.page)!.find((v) => v.surah === entry.surah && v.ayah === entry.ayah);
    return { page: entry.page, surah: entry.surah, ayah: entry.ayah, text: verse?.text ?? "" };
  });
  return { total: matches.length, hits };
}
