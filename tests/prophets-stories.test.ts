import { describe, expect, it } from "vitest";
import { PROPHETS_STORIES } from "../lib/content/prophets-stories-data";

const CHAPTER_RE = /^([a-z-]+)-ch(\d{2})$/;
const ORDINALS = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس"];
// الأنبياء المطلوب أن يغطى كل منهم بقصة كاملة من ٤ إلى ٦ فصول
const REQUIRED_FULL = ["adam", "nuh", "ibrahim", "yusuf", "sulayman", "musa", "ilyas", "idris", "alyasa", "dhulkifl", "zakariya-yahya", "harun", "ishaq-yaqub", "yunus", "ismail", "ayyub", "dawud"];

describe("قصص الأنبياء: بنية الفصول المرقمة", () => {
  const chapters = new Map<string, typeof PROPHETS_STORIES>();
  for (const story of PROPHETS_STORIES) {
    const match = CHAPTER_RE.exec(story.id);
    if (!match) continue;
    const list = chapters.get(match[1]) ?? [];
    list.push(story);
    chapters.set(match[1], list);
  }

  it("كل نبي من الأنبياء المطلوبين له أربعة إلى ستة فصول", () => {
    for (const prophet of REQUIRED_FULL) {
      const list = chapters.get(prophet) ?? [];
      expect(list.length, prophet).toBeGreaterThanOrEqual(4);
      expect(list.length, prophet).toBeLessThanOrEqual(6);
    }
  });

  it("فصول كل نبي متسلسلة الترقيم وعناوينها تحمل الترتيب الصحيح", () => {
    for (const [prophet, list] of chapters) {
      list.forEach((story, index) => {
        expect(story.id).toBe(`${prophet}-ch${String(index + 1).padStart(2, "0")}`);
        expect(story.title).toContain(`الفصل ${ORDINALS[index]}`);
      });
    }
  });

  it("كل فصل خمس صفحات على الأقل وثلاثة دروس على الأقل", () => {
    for (const [, list] of chapters) {
      for (const story of list) {
        expect(story.pages.length, story.id).toBeGreaterThanOrEqual(5);
        expect(story.lessons?.length ?? 0, story.id).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("سليمان: فصوله الخمسة بالترتيب المطلوب وبلا آيات إلياس", () => {
    const list = chapters.get("sulayman") ?? [];
    expect(list.map((story) => story.title)).toEqual([
      "سليمان عليه السلام · الفصل الأول: الميراث والملك",
      "سليمان عليه السلام · الفصل الثاني: الحكمة في القضاء",
      "سليمان عليه السلام · الفصل الثالث: النملة والهدهد وسبأ",
      "سليمان عليه السلام · الفصل الرابع: الابتلاء والأنابة",
      "سليمان عليه السلام · الفصل الخامس: بيت المقدس والوفاة",
    ]);
    for (const story of list) {
      for (const page of story.pages) {
        expect(page.ayah?.reference ?? "").not.toContain("الصافات");
      }
    }
  });
});
