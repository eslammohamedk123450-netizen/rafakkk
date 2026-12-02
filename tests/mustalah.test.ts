import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUSTALAH_TOPICS } from "../lib/content/mustalah-topics";
import { MUSTALAH_SECTIONS } from "../lib/content/mustalah-sections";

// حارس علوم الحديث: كل فقرة مقتطف حرفي من نص مجلوب ومحفوظ، بلا روابط ولا أسانيد ولا اسم مؤسسة في نص الدرس، وكل موضوع ثلاثة فصول على الأقل.
const SOURCES: Record<string, string> = JSON.parse(readFileSync(new URL("../data/source/mustalah-sources.json", import.meta.url), "utf8"));
const ALL = Object.values(SOURCES).join("\n");
const squash = (v: string) => v.replace(/\s+/g, " ");

describe("علوم الحديث", () => {
  it("القسم مسجل وكل موضوع بثلاثة فصول ومصدر مسمى", () => {
    expect(MUSTALAH_SECTIONS.length).toBe(1);
    expect(MUSTALAH_TOPICS.length).toBeGreaterThanOrEqual(6);
    for (const t of MUSTALAH_TOPICS) {
      expect(t.lecture!.chapters.length, t.id).toBeGreaterThanOrEqual(3);
      expect(t.lecture!.sources.length, t.id).toBeGreaterThan(0);
    }
  });
  it("كل فقرة حرفية من المصدر المحفوظ", () => {
    const full = squash(ALL);
    for (const t of MUSTALAH_TOPICS) for (const c of t.lecture!.chapters) for (const p of c.paragraphs) expect(full.includes(squash(p)), `${t.id}: ${p.slice(0, 40)}`).toBe(true);
  });
  it("بلا روابط ولا سلاسل إسناد ولا اسم مؤسسة ولا كلمات لاتينية", () => {
    for (const t of MUSTALAH_TOPICS) for (const c of t.lecture!.chapters) for (const p of c.paragraphs) {
      expect(p, t.id).not.toMatch(/https?:|www\.|shamela|islamweb/);
      expect(p, t.id).not.toMatch(/(حَدَّثَنَا|أَخْبَرَنَا|حدثنا|أخبرنا|دار الإفتاء|فضيلة)/);
      expect(p, t.id).not.toMatch(/[A-Za-z]{4,}/);
    }
  });
});
