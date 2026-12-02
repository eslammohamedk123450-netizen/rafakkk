import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BATTLES_TOPICS } from "../lib/content/battles-data";
import { BATTLES_SECTIONS } from "../lib/content/battles-sections";

// حارس قسم المعارك: كل واقعة مثبتة بعبارة من نص المصدر المؤرشف، ولا أسماء مصادر داخل المتن.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٱ/g, "ا").replace(/ـ/g, "")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}

const BANNED = /ابن كثير|البداية والنهاية|ابن إسحاق|ابن هشام|الواقدي|سيف بن عمر|ويكي مصدر|ابن جرير|الطبري|البخاري|ابن الأثير|موسى بن عقبة|الذهبي|يونس بن بكير|النجوم الزاهرة|ابن تغري/;

const TOPICS: { id: string; file: string; chapters: number }[] = [
  { id: "mutah-battle", file: "battles-mutah", chapters: 6 },
  { id: "tabuk-campaign", file: "battles-tabuk", chapters: 6 },
  { id: "yamama-battle", file: "battles-yamama", chapters: 6 },
  { id: "qadisiyya-battle", file: "battles-qadisiyya", chapters: 6 },
  { id: "yarmuk-battle", file: "battles-yarmuk", chapters: 6 },
  { id: "misr-conquest", file: "battles-misr", chapters: 5 },
  { id: "andalus-conquest", file: "battles-andalus", chapters: 5 },
  { id: "hattin-battle", file: "battles-hattin", chapters: 6 },
  { id: "jalut-battle", file: "battles-jalut", chapters: 6 },
  { id: "qustantiniyya-conquest", file: "battles-qustantiniyya", chapters: 5 },
];

for (const { id, file, chapters } of TOPICS) {
  const SOURCES: { pages: Record<string, string[]> } = read(file + "-sources.json");
  const FACTS: { chapters: [string, string][][] } = read(file + "-facts.json");
  const LECTURE = BATTLES_TOPICS.find((t) => t.id === id)!.lecture!;
  const source = letters(Object.values(SOURCES.pages).flat().join(" "));

  describe("معركة: " + id, () => {
    it("مسجلة في أقسام المعارك وعدد فصولها كامل", () => {
      expect(BATTLES_SECTIONS.some((s) => s.topics!.some((t) => t.id === id))).toBe(true);
      expect(LECTURE.chapters.length).toBe(chapters);
    });

    it("كل واقعة مذكورة في الفصل ومثبتة بعبارة من المصدر", () => {
      LECTURE.chapters.forEach((chapter, i) => {
        const tag = "الفصل " + (i + 1);
        const facts = FACTS.chapters[i];
        expect(facts.length, tag).toBeGreaterThan(0);
        const body = letters(chapter.paragraphs.join(" "));
        for (const [claim, quote] of facts) {
          expect(body.includes(letters(claim)), tag + " الفصل لا يذكر: " + claim).toBe(true);
          expect(source.includes(letters(quote)), tag + " المصدر لا يثبت: " + quote).toBe(true);
        }
      });
    });

    it("لا فصل بلا درس مستفاد، ولا مصدر داخل المتن", () => {
      for (const chapter of LECTURE.chapters) {
        expect(chapter.paragraphs.some((p) => p.startsWith("الدرس")), chapter.title).toBe(true);
        expect(chapter.paragraphs.join(" ")).not.toMatch(BANNED);
      }
    });
  });
}
