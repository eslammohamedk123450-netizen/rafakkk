import { describe, expect, it } from "vitest";
import { validateContentPack } from "../lib/content/validation";
import { BUILTIN_CONTENT, BUILTIN_CONTENT_VERSION } from "../lib/content/seed";

const entry = {
  id: "remote-entry-1",
  category: "morning",
  title: "ذكر موثق",
  body: "نص الذكر",
  repetition: "ثلاث مرات",
  sourceName: "صحيح البخاري",
  sourceReference: "حديث 1",
  sourceUrl: "https://example.org/hadith/1",
  authenticity: "صحيح",
};

describe("validateContentPack", () => {
  it("accepts a versioned pack with a sourced item", () => {
    expect(validateContentPack({ version: "2", entries: [entry] })).toEqual({ version: "2", entries: [entry] });
  });

  it("accepts an empty published snapshot", () => {
    expect(validateContentPack({ version: "3", entries: [] }).entries).toEqual([]);
  });

  it("rejects unknown categories", () => {
    expect(() => validateContentPack({ version: "2", entries: [{ ...entry, category: "made-up" }] })).toThrow("تصنيف");
  });

  it("rejects religious content without source metadata", () => {
    expect(() => validateContentPack({ version: "2", entries: [{ ...entry, sourceReference: "" }] })).toThrow("مصدر ومرجع ورابط");
  });

  it("rejects non-http(s) source URLs", () => {
    expect(() => validateContentPack({ version: "2", entries: [{ ...entry, sourceUrl: "javascript:alert(1)" }] })).toThrow("مصدر ومرجع ورابط");
  });

  it("rejects reserved built-in identifiers and duplicates", () => {
    expect(() => validateContentPack({ version: "2", entries: [{ ...entry, id: "builtin-dua-1" }] })).toThrow("محجوز");
    expect(() => validateContentPack({ version: "2", entries: [entry, entry] })).toThrow("مكرر");
  });
});

describe("Hisn al-Muslim built-in adhkar library", () => {
  const sourceName = "حصن المسلم، سعيد بن علي بن وهف القحطاني (نقلًا عن sunnah.com)";
  const sourced = BUILTIN_CONTENT.filter((item) => item.sourceName === sourceName);
  const minimums: Record<string, number> = {
    morning: 10,
    evening: 10,
    after_prayer: 8,
    sleep_wake: 4,
    istighfar: 3,
    salawat: 2,
    dua: 5,
    wudu: 2,
    mosque: 3,
    prayer: 9,
  };

  it("ships the next built-in content version", () => {
    expect(BUILTIN_CONTENT_VERSION).toBe("builtin-3");
  });

  it("meets every requested category minimum", () => {
    for (const [category, minimum] of Object.entries(minimums)) {
      expect(sourced.filter((item) => item.category === category).length).toBeGreaterThanOrEqual(minimum);
    }
    expect(sourced).toHaveLength(56);
  });

  it("gives every Hisn item a unique builtin id, non-empty text, repetition and a page link", () => {
    const ids = sourced.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of sourced) {
      expect(item.id).toMatch(/^builtin-(morning|evening|after_prayer|sleep_wake|istighfar|salawat|dua|wudu|mosque|prayer)-\\d{3}$/);
      expect(item.body.trim().length).toBeGreaterThan(0);
      expect(item.repetition?.trim().length).toBeGreaterThan(0);
      expect(item.sourceUrl).toMatch(/^https:\/\/sunnah\\.com\/hisn:\\d+[a-z]?$/);
      expect(item.sourceReference).toContain("Hisn al-Muslim");
      expect(item.authenticity === "صحيح" || item.authenticity === "حسن").toBe(true);
    }
  });

  it("accepts the added categories in published content packs", () => {
    for (const category of ["wudu", "mosque", "prayer"]) {
      expect(validateContentPack({ version: "4", entries: [{ ...entry, category }] }).entries[0].category).toBe(category);
    }
  });
});
