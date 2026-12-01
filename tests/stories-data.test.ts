import { describe, expect, it } from "vitest";
import { STORIES, STORY_GROUPS } from "../lib/content/stories-data";
import { getQuranVerse } from "../lib/quran";

const hasLatin = /[A-Za-z]/;
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const surahNames: Record<string, number> = {
  "البقرة": 2,
  "آل عمران": 3,
  "المائدة": 5,
  "التوبة": 9,
  "الحجر": 15,
  "الإسراء": 17,
  "الأحزاب": 33,
  "الفتح": 48,
  "القلم": 68,
  "المدثر": 74,
  "العلق": 96,
};

describe("قصص الأنبياء والصحابة والأئمة", () => {
  it("يبدأ بقصة النبي محمد ﷺ ثم بقية القصص دون تكرار", () => {
    expect(STORIES[0].id).toBe("prophet-muhammad");
    expect(STORIES[0].title).toBe("سيرة النبي محمد ﷺ");
    expect(new Set(STORIES.map((story) => story.id)).size).toBe(STORIES.length);
    expect(STORIES.length).toBeGreaterThanOrEqual(9);
  });

  it("لكل قصة مجموعة معروفة من مجموعات الأيقونات", () => {
    const groupIds = STORY_GROUPS.map((group) => group.id);
    expect(groupIds).toEqual(["prophets", "quran", "companions", "imams"]);
    for (const group of STORY_GROUPS) {
      expect(group.title).not.toMatch(hasLatin);
      expect(group.icon.length).toBeGreaterThan(2);
    }
    for (const story of STORIES) {
      expect(groupIds).toContain(story.group);
    }
    expect(STORIES.filter((story) => story.group === "prophets").length).toBeGreaterThanOrEqual(8);
  });

  it("لكل قصة مرجع عربي ودرس عربي دون روابط", () => {
    for (const story of STORIES) {
      expect(story.reference.trim()).not.toBe("");
      expect(story.reference).not.toMatch(hasLatin);
      expect(story.title).not.toMatch(hasLatin);
      expect(story.lesson).not.toMatch(hasLatin);
      expect("url" in story).toBe(false);
    }
  });

  it("كل قصة بلا صور: لا حقل مشهد في أي صفحة", () => {
    for (const story of STORIES) {
      for (const page of story.pages) {
        expect(Object.keys(page).sort()).toEqual(
          Object.keys(page).sort().filter((key) => ["title", "text", "ayah"].includes(key))
        );
        expect("scene" in page).toBe(false);
      }
      expect(Object.keys(story).sort()).toEqual(["group", "id", "lesson", "pages", "reference", "title"]);
    }
  });

  it("لكل قصة خمس صفحات على الأقل، وقصة النبي ﷺ كاملة بصفحاتها", () => {
    for (const story of STORIES) {
      expect(story.pages.length).toBeGreaterThanOrEqual(5);
      for (const page of story.pages) {
        expect(page.text.trim().length).toBeGreaterThan(20);
        expect(page.text).not.toMatch(hasLatin);
        if (page.title) expect(page.title).not.toMatch(hasLatin);
      }
    }
    expect(STORIES[0].pages.length).toBeGreaterThanOrEqual(15);
  });

  it("يطابق نص كل آية بيانات المصحف حرفيًا", () => {
    let count = 0;
    for (const story of STORIES) {
      for (const page of story.pages) {
        if (!page.ayah) continue;
        count += 1;
        const match = /سورة (.+?) · الآي(?:ة|ات) ([٠-٩]+)(?:–([٠-٩]+))?/.exec(page.ayah.reference);
        expect(match, page.ayah.reference).not.toBeNull();
        const surah = surahNames[match![1]];
        expect(surah, page.ayah.reference).toBeDefined();
        const from = Number(match![2].replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit))));
        const to = match![3]
          ? Number(match![3].replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit))))
          : from;
        const expected = [];
        for (let ayah = from; ayah <= to; ayah += 1) {
          const verse = getQuranVerse(surah, ayah);
          expect(verse, page.ayah.reference).toBeTruthy();
          expected.push(verse!.text);
        }
        expect(page.ayah.text).toBe(expected.join(" "));
        expect(page.ayah.reference).not.toMatch(hasLatin);
      }
    }
    expect(count).toBeGreaterThanOrEqual(10);
  });
});
