import { describe, expect, it } from "vitest";
import { validateContentPack } from "../lib/content/validation";
import { BUILTIN_CONTENT, BUILTIN_CONTENT_VERSION, HISN_SOURCE_NAME } from "../lib/content/seed";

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
  const sourceName = HISN_SOURCE_NAME;
  const sourced = BUILTIN_CONTENT.filter((item) =>
    item.sourceName === sourceName || item.sourceName === "الموسوعة الحديثية - الدرر السنية"
  );
  const sectionEntries = (section: string) =>
    section === "home" || section === "food" || section === "travel"
      ? sourced.filter((item) => item.id.startsWith(`builtin-${section}-`))
      : sourced.filter((item) =>
          item.category === section && !/^(builtin-home-|builtin-food-|builtin-travel-)/.test(item.id)
        );
  const minimums: Record<string, number> = {
    morning: 10,
    evening: 10,
    after_prayer: 8,
    sleep_wake: 4,
    istighfar: 3,
    salawat: 2,
    wudu: 2,
    mosque: 3,
    prayer: 14,
    home: 3,
    food: 6,
    travel: 6,
    dua: 2,
  };

  it("ships the next built-in content version", () => {
    expect(BUILTIN_CONTENT_VERSION).toBe("builtin-5");
  });

  it("meets every requested category minimum", () => {
    for (const [category, minimum] of Object.entries(minimums)) {
      expect(sectionEntries(category).length).toBeGreaterThanOrEqual(minimum);
    }
    expect(sourced).toHaveLength(73);
  });

  it("gives every sourced item a unique builtin id, non-empty text, optional repetition and a source reference", () => {
    const ids = sourced.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of sourced) {
      expect(item.id).toMatch(/^builtin-(morning|evening|after_prayer|sleep_wake|istighfar|salawat|dua|wudu|mosque|prayer|home|food|travel)-\d{3}$/);
      expect(item.body.trim().length).toBeGreaterThan(0);
      if (item.repetition !== null && item.repetition !== undefined) {
        expect(item.repetition.trim().length).toBeGreaterThan(0);
      }
      expect(item.sourceUrl).toMatch(/^https:\/\/(sunnah\.com\/hisn:\d+[a-z]?|dorar\.net\/h\/[A-Za-z0-9]+)$/);
      expect(item.sourceReference).toMatch(/(حصن المسلم|سنن الترمذي)/);
      expect(item.sourceReference).toMatch(/؛ (صحيح|حسن(?: غريب)?)$/);
      expect(item.authenticity === "صحيح" || item.authenticity === "حسن").toBe(true);
    }
  });

  it("accepts the added categories in published content packs", () => {
    for (const category of ["wudu", "mosque", "prayer", "dua"]) {
      expect(validateContentPack({ version: "4", entries: [{ ...entry, category }] }).entries[0].category).toBe(category);
    }
  });
});
