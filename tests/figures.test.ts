import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FIGURES_TOPICS } from "../lib/content/figures-data";
import { FIGURES_SECTIONS } from "../lib/content/figures-sections";

// حارس محاضرات العلماء: كل واقعة في الفصل مقرونة بعبارة من نص المصدر المقروء تثبتها.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const SOURCES: { sources: Record<string, string[]> } = read("figures-sources.json");
const FACTS: { topics: Record<string, Record<string, [string, string][]>>; sourceKeys: Record<string, string[]> } = read("figures-facts.json");

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}

describe("محاضرات القادة والأبطال", () => {
  it("مسجلة في قسم واحد وفيها أربع شخصيات", () => {
    expect(FIGURES_SECTIONS.length).toBe(1);
    expect(FIGURES_SECTIONS[0].topics).toBe(FIGURES_TOPICS);
    expect(FIGURES_TOPICS.length).toBe(4);
  });

  it("كل واقعة مذكورة في الفصل ومثبتة بعبارة من المصدر", () => {
    for (const topic of FIGURES_TOPICS) {
      const chapters = topic.lecture!.chapters;
      const source = letters(FACTS.sourceKeys[topic.id].flatMap((k) => SOURCES.sources[k]).join(" "));
      chapters.forEach((chapter, i) => {
        const facts = FACTS.topics[topic.id][String(i + 1)];
        expect(facts.length, topic.id + " " + (i + 1)).toBeGreaterThan(0);
        const body = letters(chapter.paragraphs.join(" "));
        for (const [claim, quote] of facts) {
          expect(body.includes(letters(claim)), topic.id + " الفصل لا يذكر: " + claim).toBe(true);
          expect(source.includes(letters(quote)), topic.id + " المصدر لا يثبت: " + quote).toBe(true);
        }
      });
    }
  });

  it("لا فصل بلا درس مستفاد، ولا اسم مصدر أو مؤسسة داخل المتن", () => {
    for (const topic of FIGURES_TOPICS) {
      const l = topic.lecture!;
      for (const chapter of l.chapters) {
        expect(chapter.paragraphs[chapter.paragraphs.length - 1].startsWith("الدرس"), chapter.title).toBe(true);
      }
      const all = [l.intro ?? "", ...l.chapters.flatMap((c) => [c.title, ...c.paragraphs])].join(" ");
      expect(all).not.toMatch(/ابن النديم|مجلة الرسالة|ابن كثير|خزانة الحكمة|دار الحكمة|الأزهر|برنستون|البيمارستان|جامعة/);
      expect(all).not.toMatch(/الشيعة|الرافضة/);
    }
  });
});
