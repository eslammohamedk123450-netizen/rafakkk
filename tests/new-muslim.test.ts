import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { NEW_MUSLIM_TOPICS } from "../lib/content/new-muslim-data";
import { NEW_MUSLIM_SECTIONS } from "../lib/content/new-muslim-sections";
import { buildSearchEntries } from "../lib/search/index";

// حارس قسم «المسلم الجديد»: كل فصل درس كامل، وكل واقعة فيه مقرونة بعبارة من نص المصدر المقروء.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const SOURCES: { sources: Record<string, string[]> } = read("new-muslim-sources.json");
const FACTS: { topics: Record<string, Record<string, [string, string][]>>; sourceKeys: Record<string, string[]> } = read("new-muslim-facts.json");

const ORDER = [
  "shahada-meaning", "shahada-say", "wudu-first", "salah-first", "pillars-five",
  "learn-order", "tahara-basics", "fast-first", "family-nonmuslim", "learn-with-whom",
  "shy-questions", "mistakes-start", "istifta-where",
];

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}

describe("قسم المسلم الجديد", () => {
  it("مسجل في قسم واحد وفيه ثلاثة عشر موضوعًا بالترتيب المتفق عليه", () => {
    expect(NEW_MUSLIM_SECTIONS.length).toBe(1);
    expect(NEW_MUSLIM_SECTIONS[0].topics).toBe(NEW_MUSLIM_TOPICS);
    expect(NEW_MUSLIM_TOPICS.map((t) => t.id)).toEqual(ORDER);
    expect(new Set(NEW_MUSLIM_TOPICS.map((t) => t.id)).size).toBe(ORDER.length);
  });

  it("كل موضوع درس كامل من ثلاثة فصول على الأقل، وكل فصل فقرات تنتهي بدرس مستفاد", () => {
    for (const topic of NEW_MUSLIM_TOPICS) {
      const l = topic.lecture!;
      expect(l.chapters.length, topic.id).toBeGreaterThanOrEqual(3);
      expect(l.intro!.length, topic.id).toBeGreaterThan(50);
      for (const chapter of l.chapters) {
        expect(chapter.paragraphs.length, topic.id + " " + chapter.title).toBeGreaterThanOrEqual(3);
        expect(chapter.paragraphs[chapter.paragraphs.length - 1].startsWith("الدرس"), chapter.title).toBe(true);
      }
      expect(l.sources.length, topic.id).toBeGreaterThan(0);
    }
  });

  it("كل واقعة مذكورة في الفصل ومثبتة بعبارة من المصدر المقروء", () => {
    for (const topic of NEW_MUSLIM_TOPICS) {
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

  it("لا اسم مصدر أو مؤسسة داخل المتن، ولا طعن في طوائف، وذكر دار الإفتاء في سطر الاستفتاء فقط", () => {
    for (const topic of NEW_MUSLIM_TOPICS) {
      const l = topic.lecture!;
      const all = [l.intro ?? "", ...l.chapters.flatMap((c) => [c.title, ...c.paragraphs])];
      for (const paragraph of all) {
        expect(paragraph, paragraph).not.toMatch(/ابن كثير|صحيح البخاري|صحيح مسلم|القرطبي|رواه|حدثنا|أخبرنا|الألباني|الترمذي|النسائي|ابن ماجه|مسند|سنن|ويكيبيديا/);
        expect(paragraph, paragraph).not.toMatch(/الشيعة|الرافضة|الخوارج|الوهابية/);
        expect(paragraph, paragraph).not.toMatch(/[A-Za-z]/);
        const sentences = paragraph.split(/(?<=\.)/);
        for (const sentence of sentences) {
          if (sentence.includes("دار الإفتاء")) {
            expect(sentence, sentence).toContain("اسأل");
          }
        }
      }
    }
  });

  it("مسجل في البحث تحت مساره الخاص", () => {
    const entries = buildSearchEntries().filter((e) => e.route === "/new-muslim");
    expect(entries.length).toBeGreaterThanOrEqual(NEW_MUSLIM_TOPICS.length);
    const titles = entries.map((e) => e.title).join(" ");
    for (const topic of NEW_MUSLIM_TOPICS) expect(titles).toContain(topic.title);
  });
});
