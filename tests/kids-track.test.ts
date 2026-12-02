import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { KIDS_TRACK_DUAS } from "../lib/content/kids-track-duas";
import { KIDS_TRACK_MANNERS } from "../lib/content/kids-track-manners";

// حارس مسار الأطفال: كل فقرة مقتطف حرفي من مصدر محفوظ، بلا روابط ولا أسانيد ولا أسماء مؤسسات، وكل موضوع ثلاثة فصول على الأقل، وبلا صور.
const SOURCES: Record<string, string> = JSON.parse(readFileSync(new URL("../data/source/kids-track-sources.json", import.meta.url), "utf8"));
const full = Object.values(SOURCES).join("\n").replace(/\s+/g, " ");
const TOPICS = [...KIDS_TRACK_DUAS, ...KIDS_TRACK_MANNERS];

describe("مسار الأطفال", () => {
  it("المواضيع كاملة وبلا صور", () => {
    expect(KIDS_TRACK_DUAS.length).toBeGreaterThanOrEqual(6);
    expect(KIDS_TRACK_MANNERS.length).toBeGreaterThanOrEqual(3);
    for (const t of TOPICS) {
      expect(t.art, t.id).toBeUndefined();
      expect(t.lecture!.chapters.length, t.id).toBeGreaterThanOrEqual(3);
      expect(t.lecture!.sources.length, t.id).toBeGreaterThan(0);
    }
  });
  it("كل فقرة حرفية من المصدر المحفوظ", () => {
    for (const t of TOPICS) for (const c of t.lecture!.chapters) for (const p of c.paragraphs) expect(full.includes(p.replace(/\s+/g, " ")), `${t.id}: ${p.slice(0, 40)}`).toBe(true);
  });
  it("بلا روابط ولا سلاسل إسناد ولا اسم مؤسسة", () => {
    for (const t of TOPICS) for (const c of t.lecture!.chapters) for (const p of c.paragraphs) {
      expect(p, t.id).not.toMatch(/https?:|www\.|shamela/);
      expect(p, t.id).not.toMatch(/(حَدَّثَنَا|أَخْبَرَنَا|حدثنا|أخبرنا|دار الإفتاء|فضيلة|رواه|متفق)/);
      expect(p, t.id).not.toMatch(/[A-Za-z]{4,}/);
    }
  });
});
