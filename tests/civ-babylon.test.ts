import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BABYLON_LECTURE } from "../lib/content/civ-babylon-data";
import { CIV_SECTIONS } from "../lib/content/civ-sections";

// حارس بابل وآشور: كل واقعة في الفصل مقرونة بعبارة من نص المصدر المؤرشف تثبتها.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const SOURCES: { pages: Record<string, string[]> } = read("civ-babylon-sources.json");
const FACTS: { chapters: [string, string][][] } = read("civ-babylon-facts.json");

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const source = letters(Object.values(SOURCES.pages).flat().join(" "));

describe("بابل وآشور", () => {
  it("مسجلة في قسم الدول والحضارات وفيها تسعة فصول", () => {
    expect(CIV_SECTIONS.some((s) => s.id === "civ-babylon")).toBe(true);
    expect(BABYLON_LECTURE.chapters.length).toBe(9);
    expect(BABYLON_LECTURE.chapters.map((c) => c.title).every((t) => t.length > 0)).toBe(true);
  });

  it("كل واقعة مذكورة في الفصل ومثبتة بعبارة من المصدر", () => {
    BABYLON_LECTURE.chapters.forEach((chapter, i) => {
      const id = "الفصل " + (i + 1);
      const facts = FACTS.chapters[i];
      expect(facts.length, id).toBeGreaterThan(0);
      const body = letters(chapter.paragraphs.join(" "));
      for (const [claim, quote] of facts) {
        expect(body.includes(letters(claim)), id + " الفصل لا يذكر: " + claim).toBe(true);
        expect(source.includes(letters(quote)), id + " المصدر لا يثبت: " + quote).toBe(true);
      }
    });
  });

  it("لا فصل بلا درس مستفاد، ولا مصدر داخل المتن", () => {
    for (const chapter of BABYLON_LECTURE.chapters) {
      expect(chapter.paragraphs.some((p) => p.startsWith("الدرس")), chapter.title).toBe(true);
      expect(chapter.paragraphs.join(" ")).not.toMatch(/صاعد الأندلسي|ياقوت|الحموي|ابن الأثير|معجم البلدان|طبقات الأمم|الكامل في التاريخ/);
    }
  });
});
