import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { HADITHS, NAWAWI_CATEGORY, filterHadithsByCategory } from "../lib/content/hadith-data";
import { LIBRARY_HADITHS } from "../lib/content/hadith-library.generated";

const source = JSON.parse(readFileSync(new URL("../data/source/hadith-library-hadith.json", import.meta.url), "utf8")).items as Record<
  string,
  { fullText: string; grades: { grade: string }[] }
>;
const strip = (value: string) =>
  value
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200e\u200f]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\u0621-\u064A]+/g, " ")
    .trim();

describe("مكتبة الأحاديث: الأربعون النووية وأحاديث الموضوعات", () => {
  it("كل متن مقتطف حرفي من نص الحديث الكامل المحفوظ في ملف المصدر", () => {
    for (const hadith of LIBRARY_HADITHS) {
      const record = source[hadith.source];
      expect(record, hadith.source).toBeDefined();
      expect(strip(record.fullText).includes(strip(hadith.text)), hadith.id).toBe(true);
      expect(strip(hadith.text).split(" ").length, hadith.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("لا نص بلا مصدر ولا مصدر بلا نص", () => {
    expect(new Set(LIBRARY_HADITHS.map((hadith) => hadith.source)).size).toBe(LIBRARY_HADITHS.length);
    expect(Object.keys(source).sort()).toEqual(LIBRARY_HADITHS.map((hadith) => hadith.source).sort());
  });

  it("الأربعون النووية: أرقام من ١ إلى ٤٢ دون تكرار، ومتنها من الكتب الستة", () => {
    const set = filterHadithsByCategory(NAWAWI_CATEGORY);
    const numbers = set.map((hadith) => hadith.nawawi as number);
    expect(new Set(numbers).size).toBe(numbers.length);
    expect(set.length).toBeGreaterThanOrEqual(38);
    expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
    for (const number of numbers) {
      expect(number).toBeGreaterThanOrEqual(1);
      expect(number).toBeLessThanOrEqual(42);
    }
    // أحاديث الأصل التي هي من الأربعين وُسمت دون تكرار
    for (const id of ["البخاري-١", "البخاري-١٣", "مسلم-٢٢٣"]) {
      expect(HADITHS.find((hadith) => hadith.id === id)?.nawawi, id).toBeGreaterThan(0);
    }
  });

  it("الراوي واسم الكتاب ورقم الحديث موجودة في كل حديث", () => {
    for (const hadith of LIBRARY_HADITHS) {
      expect(hadith.narrator.trim()).not.toBe("");
      expect(String(hadith.number)).toMatch(/^[٠-٩]+[أ-ي]?$/);
      expect(hadith.text).not.toMatch(/[A-Za-z]/);
    }
  });
});
