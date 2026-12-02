import { describe, expect, it } from "vitest";
import { searchQuran, normalizeQuranQuery } from "../lib/quran/search";
import { getQuranVerse } from "../lib/quran";

describe("بحث المصحف", () => {
  it("يجد آية الكرسي بكلمات بلا تشكيل ويعيد صفحتها", () => {
    const { hits } = searchQuran("الحي القيوم");
    const kursi = hits.find((h) => h.surah === 2 && h.ayah === 255);
    expect(kursi).toBeTruthy();
    expect(kursi!.page).toBeGreaterThan(0);
  });
  it("الرحمن بالتشكيل وبدونه يعطيان النتائج نفسها", () => {
    expect(searchQuran("الرحمن", 5).total).toBe(searchQuran("الرَّحْمَٰن", 5).total);
    expect(searchQuran("الرحمن", 5).total).toBeGreaterThan(10);
  });
  it("كلمة قصيرة جدًا أو فارغة لا تعطي نتائج", () => {
    expect(searchQuran("ا").total).toBe(0);
    expect(searchQuran("   ").total).toBe(0);
  });
  it("كل نتيجة تطابق الآية المحفوظة ورقم الصفحة صحيح", () => {
    for (const hit of searchQuran("الصبر", 30).hits) {
      expect(getQuranVerse(hit.surah, hit.ayah)!.text).toBe(hit.text);
      expect(normalizeQuranQuery(hit.text)).toContain("الصبر");
    }
  });
  it("الكلمات المتعددة كلها مطلوبة", () => {
    const a = searchQuran("الله", 1).total;
    const b = searchQuran("الله الصابرين", 1).total;
    expect(b).toBeLessThan(a);
    expect(b).toBeGreaterThan(0);
  });
});

describe("بحث المصحف: الإملاء", () => {
  it("«الصلاة» و«الصابرين» بالإملاء المعتاد تجدان آياتهما", () => {
    expect(searchQuran("الصلاة", 5).total).toBeGreaterThan(20);
    expect(searchQuran("الصابرين", 5).hits.some((h) => h.surah === 2 && h.ayah === 153)).toBe(true);
  });
});
