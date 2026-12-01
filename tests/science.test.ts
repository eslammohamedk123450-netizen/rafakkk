import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SCIENCE_TOPICS } from "../lib/content/science-data";
import { SCIENCE_SECTIONS } from "../lib/content/science-sections";
import { SCIENCE_CHAPTERS } from "../lib/content/science-chapters";

// حارس قسم العلوم: كل فقرة في كل فصل مقتطف حرفي متصل من نص الفصل المؤرشف من المقدمة (الباب السادس)،
// والفصول مقسّمة بعناوين وأيقونات، والمصدر في أسفل الدرس لا داخل نصه.
const SOURCES: { sources: Record<string, string> } = JSON.parse(readFileSync(new URL("../data/source/science-sources.json", import.meta.url), "utf8"));

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
// المقارنة على سيل الحروف العربية وحدها، فلا تتأثر بالمسافات وعلامات الترقيم.
const norm = (v: string) => v.split(/\s+/).map(letters).join("");

describe("العلوم", () => {
  it("القسم مسجل وفيه كل المواضيع وكل موضوع درس مقسّم إلى فصول", () => {
    const all = SCIENCE_SECTIONS.flatMap((s) => s.topics ?? []);
    expect(SCIENCE_SECTIONS.length).toBe(3);
    expect(all.length).toBe(16);
    expect(new Set(all.map((t) => t.id)).size).toBe(all.length);
    for (const topic of all) {
      expect(topic.lecture, topic.id).toBeDefined();
      expect(topic.lecture!.chapters.length, topic.id).toBeGreaterThan(0);
      expect(topic.lecture!.sources.length, topic.id).toBeGreaterThan(0);
    }
    expect(SCIENCE_TOPICS.length).toBe(16);
  });

  it("كل فقرة مقتطف حرفي متصل من نص الفصل المؤرشف", () => {
    for (const [topicId, chapters] of Object.entries(SCIENCE_CHAPTERS)) {
      for (const chapter of chapters) {
        expect(chapter.chapterRefs.length, topicId).toBeGreaterThan(0);
        const full = chapter.chapterRefs.map((n) => norm(SOURCES.sources["mq-ch-" + n] ?? ""));
        expect(full.every((f) => f.length > 0), topicId).toBe(true);
        for (const p of chapter.paragraphs) {
          const shown = norm(p);
          expect(shown.length, topicId + ": " + chapter.title).toBeGreaterThan(20);
          expect(full.some((f) => f.includes(shown)), `${topicId}: ${chapter.title}: فقرة غير موجودة حرفيًا`).toBe(true);
        }
      }
    }
  });

  it("الدروس المعروضة هي فصول البيانات بالضبط", () => {
    for (const topic of SCIENCE_TOPICS) {
      const chapters = SCIENCE_CHAPTERS[topic.id];
      expect(topic.lecture!.chapters.map((c) => [c.title, c.icon, c.paragraphs]), topic.id).toEqual(
        chapters.map((c) => [c.title, c.icon, c.paragraphs]),
      );
    }
  });
});
