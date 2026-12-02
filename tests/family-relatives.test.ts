import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FAMILY_SECTIONS } from "../lib/content/family-data";
import { RELATIVES_TOPICS } from "../lib/content/family-relatives-data";
import { getQuranVerse } from "../lib/quran";

const SOURCE: { topics: Record<string, { fullText: string }> } = JSON.parse(
  readFileSync(new URL("../data/source/family-relatives-source.json", import.meta.url), "utf8")
);

function letters(v: string): string {
  return v
    .replace(/[^\u0621-\u064a]/g, "")
    .replace(/[\u0623\u0625\u0622]/g, "\u0627")
    .replace(/\u0649/g, "\u064a")
    .replace(/\u0629/g, "\u0647");
}

describe("قسم علاقات أسرية خاصة", () => {
  const section = FAMILY_SECTIONS.find((s) => s.id === "relatives");
  it("مسجل في قسم الأسرة بموضوعاته", () => {
    expect(section?.topics).toBe(RELATIVES_TOPICS);
    expect(RELATIVES_TOPICS.map((t) => t.id)).toEqual(["rel-inlaws", "rel-qudwa", "rel-visit"]);
  });
  it("الدرس مقاطع حرفية من المقال المحفوظ وبلا لاتينية", () => {
    for (const t of RELATIVES_TOPICS) {
      const full = letters(SOURCE.topics[t.id].fullText);
      for (const para of t.lesson.text.split("\n\n")) expect(full.includes(letters(para)), para.slice(0, 40)).toBe(true);
      expect(t.lesson.reference).toMatch(/^دار الإفتاء المصرية، (فتوى (رقم \d+ |رقم [٠-٩]+ )?|مقال )بعنوان «.+» بتاريخ .+/);
      for (const s of [t.plainLesson.text, t.lesson.text, ...t.items.map((i) => i.text)]) expect(s).not.toMatch(/[A-Za-z]/);
      expect(t.plainLesson.text).toContain("اسأل عالمًا أو دار الإفتاء المصرية");
      expect(t.plainLesson.text.startsWith("إرشاد عام")).toBe(false);
      expect(t.plainLesson.text).not.toMatch(/(حدثنا|أخبرنا|مش |اللي|عشان)/);
    }
  });
  it("الآيات مطابقة للمصحف والأحاديث من الأرشيف", () => {
    const quran = [[30, 21], [4, 19]];
    const items = RELATIVES_TOPICS[0].items;
    quran.forEach(([s, a], i) => expect(items[i].text).toBe(getQuranVerse(s, a)?.text));
    const q2 = [...RELATIVES_TOPICS[1].items, ...RELATIVES_TOPICS[2].items.slice(2)];
    expect(q2[0].text).toBe(getQuranVerse(66, 6)?.text);
    expect(q2[1].text).toBe(getQuranVerse(25, 74)?.text);
    for (const h of [...items, ...q2].filter((i) => i.type === "hadith")) {
      expect(h.grade).toBe("صحيح");
      expect(h.text.length).toBeGreaterThan(30);
    }
  });
});
