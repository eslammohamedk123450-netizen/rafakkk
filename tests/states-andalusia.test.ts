import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STATES_TOPICS } from "../lib/content/states-data";
import { STATES_SECTIONS } from "../lib/content/states-sections";

// حارس درس دولة بني أمية في الأندلس: كل واقعة مثبتة بعبارة من نص المصدر المؤرشف.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const SOURCES: { pages: Record<string, string[]> } = read("states-andalusia-sources.json");
const FACTS: { chapters: [string, string][][] } = read("states-andalusia-facts.json");
const LECTURE = STATES_TOPICS.find((t) => t.id === "andalus-umayyad-state")!.lecture!;

function letters(value: string): string {
  return value
    .replace(/[\u064B-\u0652]/g, "").replace(/\u0670/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const source = letters(Object.values(SOURCES.pages).flat().join(" "));

describe("دولة بني أمية في الأندلس", () => {
  it("مسجلة في قسم الأندلس وفيها أحد عشر فصلًا", () => {
    expect(STATES_SECTIONS.some((s) => s.topics!.some((t) => t.id === "andalus-umayyad-state"))).toBe(true);
    expect(LECTURE.chapters.length).toBe(11);
  });

  it("كل واقعة مذكورة في الفصل ومثبتة بعبارة من المصدر", () => {
    LECTURE.chapters.forEach((chapter, i) => {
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
    for (const chapter of LECTURE.chapters) {
      expect(chapter.paragraphs.some((p) => p.startsWith("الدرس")), chapter.title).toBe(true);
      expect(chapter.paragraphs.join(" ")).not.toMatch(/ابن عذاري|البيان المغرب|ابن الأثير|الكامل في التاريخ|المراكشي/);
    }
  });
});
