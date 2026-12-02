import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ASMA_ENTRIES, ASMA_INTRO, ASMA_TOPICS, asmaNameExcerpts, asmaNameTopicId } from "../lib/content/asma-data";
import { ASMA_NAMES } from "../lib/content/asma-names";
import { ASMA_NAMES_EN } from "../lib/content/en/asma-names";
import { getNameOfTheDay } from "../lib/asma-of-day";
import { ASMA_SECTIONS } from "../lib/content/asma-sections";
import { getQuranVerse } from "../lib/quran";

// حارس قسم أسماء الله الحسنى: كل مقتطف حرفي من شرح الخطابي المؤرشف، وكل آية موجودة في المصحف وفيها الاسم أو صفته، وكل حديث مطابق لنص البخاري المؤرشف.
const SOURCE: { entries: Record<string, { text: string }>; intro: string; hadith: Record<string, string> } = JSON.parse(
  readFileSync(new URL("../data/source/asma-khattabi.json", import.meta.url), "utf8"),
);

function letters(value: string): string {
  return value
    .replace(/ٰ/g, "ا")
    .replace(/[ً-ْ]/g, "").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}

// جذر الاسم في الآية أو الحديث، لكل اسم نص يجب أن يظهر فيها.
const STEM: Record<number, string> = {
  1: "الله", 2: "الرحيم", 4: "الملك", 5: "القدوس", 6: "السلام", 7: "المؤمن", 8: "المهيمن", 9: "العزيز", 10: "الجبار", 11: "المتكبر", 12: "الخالق", 13: "البارئ", 14: "المصور", 15: "الغفار", 16: "القهار", 17: "الوهاب", 18: "الرزاق", 19: "الفتاح", 20: "عليم", 21: "يقبض", 23: "خافضة", 25: "تعز", 27: "السميع", 28: "البصير", 29: "حكم", 30: "بالعدل", 31: "اللطيف", 32: "الخبير", 33: "حليم", 34: "العظيم", 35: "غفور", 36: "شكور", 37: "العلي", 38: "الكبير", 39: "حفيظ", 40: "مقيتا", 41: "حسيبا", 42: "الجلال", 43: "الكريم", 44: "رقيبا", 45: "مجيب", 46: "واسع", 47: "الحكيم", 48: "الودود", 49: "المجيد", 50: "يبعث", 51: "شهيدا", 52: "الحق", 53: "الوكيل", 54: "لقوي", 55: "المتين", 56: "الولي", 57: "الحميد", 58: "احصي", 59: "يبدئ", 61: "يحي", 63: "الحي", 64: "القيوم", 65: "وجد", 66: "المجيد", 67: "الواحد", 68: "احد", 69: "الصمد", 70: "القادر", 71: "مقتدر", 74: "الاول", 75: "الاخر", 76: "الظاهر", 77: "الباطن", 78: "وال", 79: "المتعال", 80: "البر", 81: "التواب", 82: "منتقمون", 83: "عفوا", 84: "رءوف", 85: "مالك", 86: "الجلال", 87: "المقسطين", 88: "جامع", 89: "غني", 90: "يغنيكم", 92: "بضر", 94: "نور", 95: "لهاد", 96: "بديع", 97: "يبقى", 98: "الوارثون", 99: "رشدا",
};
const HADITH_STEM: Record<number, string> = { 72: "المقدم", 91: "مانع", 100: "اصبر" };

describe("أسماء الله الحسنى", () => {
  it("القسم مسجل وفيه المقدمة وتسعة وتسعون اسمًا بمعرّفات فريدة وبالترتيب", () => {
    expect(ASMA_NAMES.length).toBe(99);
    expect(ASMA_NAMES.map((n) => n.num)).toEqual(Array.from({ length: 99 }, (_, i) => i + 1));
    expect(ASMA_TOPICS.length).toBe(100);
    expect(ASMA_TOPICS.map((t) => t.id)[0]).toBe("asma-intro");
    expect(new Set(ASMA_TOPICS.map((t) => t.id)).size).toBe(100);
    expect(ASMA_SECTIONS[0].topics?.length).toBe(100);
    for (const n of ASMA_NAMES) {
      expect(ASMA_TOPICS.some((t) => t.id === asmaNameTopicId(n.num))).toBe(true);
      expect(n.reflection.length, n.name).toBeGreaterThan(10);
      const en = ASMA_NAMES_EN[n.num];
      expect(en?.translit && en.meaning && en.reflection, String(n.num)).toBeTruthy();
    }
  });

  it("كل مقتطف في أسماء الله الحسنى حرفي من شرح الخطابي", () => {
    for (const n of ASMA_NAMES) {
      const entry = ASMA_ENTRIES.find((e) => e.key === n.key)!;
      const source = SOURCE.entries[String(entry.key)];
      for (const excerpt of asmaNameExcerpts(n)) expect(letters(source.text).includes(letters(excerpt)), n.name).toBe(true);
    }
  });

  it("اسم اليوم يدور على التسعة والتسعين كلها", () => {
    const seen = new Set<number>();
    const start = Date.UTC(2026, 0, 1);
    for (let i = 0; i < 99; i++) seen.add(getNameOfTheDay(new Date(start + i * 86400000).toISOString().slice(0, 10)).num);
    expect(seen.size).toBe(99);
    expect(getNameOfTheDay("2026-12-02").num).toBe(getNameOfTheDay("2026-12-02").num);
  });

  it("كل مقتطف حرفي من شرح الخطابي المؤرشف", () => {
    for (const entry of ASMA_ENTRIES) {
      const source = SOURCE.entries[String(entry.key)];
      expect(source, entry.name).toBeDefined();
      expect(entry.excerpts.length, entry.name).toBeGreaterThan(0);
      for (const excerpt of entry.excerpts) expect(letters(source.text).includes(letters(excerpt)), `${entry.name}: مقتطف غير موجود في المصدر`).toBe(true);
    }
    for (const excerpt of ASMA_INTRO.excerpts) expect(letters(SOURCE.intro).includes(letters(excerpt))).toBe(true);
  });

  it("كل اسم له دليل: آية فيها الاسم أو حديث من البخاري مطابق للأرشيف", () => {
    for (const entry of ASMA_ENTRIES) {
      expect(Boolean(entry.quran) || Boolean(entry.hadith), `${entry.name}: بلا دليل`).toBe(true);
      if (entry.quran) {
        const verse = getQuranVerse(entry.quran.surah, entry.quran.ayah);
        expect(verse, entry.name).toBeTruthy();
        expect(letters(verse!.text).includes(letters(STEM[entry.key])), `${entry.name}: الآية لا تحمل الاسم`).toBe(true);
      }
      if (entry.hadith) {
        const full = SOURCE.hadith[String(entry.hadith.number)];
        expect(letters(full).includes(letters(entry.hadith.text)), `${entry.name}: الحديث غير مطابق`).toBe(true);
        expect(letters(entry.hadith.text).includes(letters(HADITH_STEM[entry.key])), entry.name).toBe(true);
      }
    }
    expect(letters(SOURCE.hadith["7392"]).includes(letters(ASMA_INTRO.hadith.text))).toBe(true);
  });

  it("النصوص المعروضة بلا إنجليزية ولا روابط ولا نسبة لجهة داخل نص الدرس", () => {
    for (const topic of ASMA_TOPICS) {
      expect(topic.title).not.toMatch(/[A-Za-z]/);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z0-9]|https?:|www\./);
      for (const item of topic.items) expect(item.reference).not.toMatch(/[0-9]/);
      expect(topic.plainLesson.text).not.toMatch(/دار الإفتاء المصرية (تقول|بتقول)|وزارة الأوقاف|الأوقاف المصرية|الخطابي (يقول|قال)/);
      expect(topic.lesson.reference).toContain("الخطابي");
      expect(topic.items.length).toBeGreaterThan(0);
    }
  });
});
