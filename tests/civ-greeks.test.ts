import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GREEKS_LECTURE } from "../lib/content/civ-greeks-data";
import { CIV_SECTIONS } from "../lib/content/civ-sections";

// حارس محاضرة اليونان: كل واقعة في الفصل مقرونة بعبارة من نص المصدر المؤرشف تثبتها.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const SOURCES: { pages: Record<string, string[]> } = read("civ-greeks-sources.json");
const FACTS: { topics: Record<string, [string, string][]> } = read("civ-greeks-facts.json");

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const source = letters(Object.values(SOURCES.pages).flat().join(" "));
const FACT_IDS = ["greeks-land", "greeks-alexander", "greeks-death", "greeks-successors", "greeks-ptolemies", "greeks-library", "greeks-scholars", "greeks-cleopatra", "greeks-rome"];

describe("محاضرة اليونان", () => {
  it("مسجلة في قسم الدول والحضارات وفيها تسعة فصول", () => {
    expect(CIV_SECTIONS.some((s) => s.id === "civ-greeks")).toBe(true);
    expect(GREEKS_LECTURE.chapters.length).toBe(9);
    expect(GREEKS_LECTURE.chapters.map((c) => c.title).every((t) => t.length > 0)).toBe(true);
  });

  it("كل واقعة مذكورة في الفصل ومثبتة بعبارة من المصدر", () => {
    GREEKS_LECTURE.chapters.forEach((chapter, i) => {
      const id = FACT_IDS[i];
      const facts = FACTS.topics[id];
      expect(facts.length, id).toBeGreaterThan(0);
      const body = letters(chapter.paragraphs.join(" "));
      for (const [claim, quote] of facts) {
        expect(body.includes(letters(claim)), id + " الفصل لا يذكر: " + claim).toBe(true);
        expect(source.includes(letters(quote)), id + " المصدر لا يثبت: " + quote).toBe(true);
      }
    });
  });

  it("لا فصل بلا درس مستفاد، ولا مصدر داخل المتن", () => {
    for (const chapter of GREEKS_LECTURE.chapters) {
      expect(chapter.paragraphs.some((p) => p.startsWith("الدرس")), chapter.title).toBe(true);
      expect(chapter.paragraphs.join(" ")).not.toMatch(/ابن العبري/);
    }
  });
});
