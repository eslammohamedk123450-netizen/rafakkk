import { describe, expect, it } from "vitest";
import {
  HADITHS,
  HADITH_CATEGORIES,
  filterHadithsByCategory,
  formatHadithReference,
} from "../lib/content/hadith-data";

const hasLatin = /[A-Za-z]/;
const hasLink = /(?:https?:\\/\\/|www\\.)/i;

describe("مكتبة الأحاديث الموثقة", () => {
  it("تحتوي على أربعين حديثًا على الأقل", () => {
    expect(HADITHS.length).toBeGreaterThanOrEqual(40);
  });

  it("يحتوي كل حديث على بيانات التخريج والدرجة المطلوبة", () => {
    for (const hadith of HADITHS) {
      expect(hadith.id.trim()).not.toBe("");
      expect(hadith.text.trim()).not.toBe("");
      expect(hadith.narrator.trim()).not.toBe("");
      expect(["البخاري", "مسلم"]).toContain(hadith.book);
      expect(String(hadith.number).trim()).not.toBe("");
      expect(["صحيح", "حسن"]).toContain(hadith.grade);
      expect(HADITH_CATEGORIES).toContain(hadith.category);
    }
  });

  it("لا يحتوي على تكرار في المعرّفات أو المتون أو أرقام التخريج", () => {
    expect(new Set(HADITHS.map((hadith) => hadith.id)).size).toBe(HADITHS.length);
    expect(new Set(HADITHS.map((hadith) => hadith.text)).size).toBe(HADITHS.length);
    expect(new Set(HADITHS.map((hadith) => `${hadith.book}:${hadith.number}`)).size).toBe(HADITHS.length);
  });

  it("يغطي التصنيفات السبعة ويعمل ترشيح كل تصنيف", () => {
    expect(HADITH_CATEGORIES).toHaveLength(7);
    for (const category of HADITH_CATEGORIES) {
      const matches = filterHadithsByCategory(category);
      expect(matches.length).toBeGreaterThan(0);
      expect(matches.every((hadith) => hadith.category === category)).toBe(true);
    }
    expect(filterHadithsByCategory("الكل")).toHaveLength(HADITHS.length);
  });

  it("لا يحتوي أي نص أو مرجع معروض على حروف لاتينية أو روابط", () => {
    for (const hadith of HADITHS) {
      for (const value of [hadith.id, hadith.text, hadith.narrator, hadith.book, String(hadith.number), hadith.grade, hadith.category]) {
        expect(value).not.toMatch(hasLatin);
        expect(value).not.toMatch(hasLink);
      }
      const reference = formatHadithReference(hadith);
      expect(reference).not.toMatch(hasLatin);
      expect(reference).not.toMatch(hasLink);
    }
  });
});
