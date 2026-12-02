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
    expect(RELATIVES_TOPICS.map((t) => t.id)).toEqual(["rel-inlaws", "rel-qudwa", "rel-visit", "rel-nafaqa", "rel-sakan"]);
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
  it("الآيات مطابقة للمصحف والأحاديث صحيحة بنص غير فارغ", () => {
    const expected: Record<string, [number, number][]> = {
      "rel-inlaws": [[30, 21], [4, 19]],
      "rel-qudwa": [[66, 6], [25, 74]],
      "rel-visit": [[30, 21], [2, 228], [4, 36]],
      "rel-nafaqa": [[2, 233], [2, 83]],
      "rel-sakan": [[4, 19], [30, 21]],
    };
    for (const t of RELATIVES_TOPICS) {
      const verses = t.items.filter((i) => i.type === "quran");
      expect(verses.length, t.id).toBe(expected[t.id].length);
      verses.forEach((v, k) => expect(v.text, t.id).toBe(getQuranVerse(...expected[t.id][k])?.text));
      for (const h of t.items.filter((i) => i.type === "hadith")) {
        expect(h.grade).toBe("صحيح");
        expect(h.text.length).toBeGreaterThan(20);
      }
    }
  });
});
