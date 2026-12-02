import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { YOUTH_TOPICS } from "../lib/content/youth-topics";
import { YOUTH_SECTIONS } from "../lib/content/youth-sections";

// حارس أسئلة الشباب: كل فقرة مقتطف حرفي من نص مجلوب ومحفوظ، بلا روابط ولا أسانيد ولا اسم مؤسسة في نص الدرس، وكل موضوع ثلاثة فصول على الأقل.
const SOURCES: Record<string, string> = JSON.parse(readFileSync(new URL("../data/source/youth-sources.json", import.meta.url), "utf8"));
const ALL = Object.values(SOURCES).join("\n");
const squash = (v: string) => v.replace(/\s+/g, " ");

describe("أسئلة الشباب", () => {
  it("القسم مسجل وكل موضوع بثلاثة فصول ومصدر مسمى", () => {
    expect(YOUTH_SECTIONS.length).toBe(1);
    expect(YOUTH_TOPICS.length).toBeGreaterThanOrEqual(10);
    for (const t of YOUTH_TOPICS) {
      expect(t.lecture!.chapters.length, t.id).toBeGreaterThanOrEqual(3);
      expect(t.lecture!.sources.length, t.id).toBeGreaterThan(0);
    }
  });
  it("كل فقرة حرفية من المصدر المحفوظ", () => {
    const full = squash(ALL);
    for (const t of YOUTH_TOPICS) for (const c of t.lecture!.chapters) for (const p of c.paragraphs) expect(full.includes(squash(p)), `${t.id}: ${p.slice(0, 40)}`).toBe(true);
  });
  it("بلا روابط ولا إسناد ولا اسم مؤسسة داخل نص الدرس", () => {
    for (const t of YOUTH_TOPICS) for (const c of t.lecture!.chapters) for (const p of c.paragraphs) {
      expect(p, t.id).not.toMatch(/https?:|www\.|dar-alifta/);
      expect(p, t.id).not.toMatch(/(حدثنا|أخبرنا|دار الإفتاء|مفتي الجمهورية|فضيلة)/);
      expect(p, t.id).not.toMatch(/[A-Za-z]{4,}/);
    }
  });
});
