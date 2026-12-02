import { describe, expect, it } from "vitest";
import { STORIES, STORY_GROUPS } from "../lib/content/stories-data";
import { getQuranVerse } from "../lib/quran";

const hasLatin = /[A-Za-z]/;
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const surahNames: Record<string, number> = {
  "النساء": 4,
  "الحاقة": 69,
  "الأحقاف": 46,
  "الفجر": 89,
  "الشعراء": 26,
  "سبإ": 34,
  "النمل": 27,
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
  "الأعراف": 7,
  "يونس": 10,
  "هود": 11,
  "يوسف": 12,
  "مريم": 19,
  "طه": 20,
  "الأنبياء": 21,
  "القصص": 28,
  "لقمان": 31,
  "الصافات": 37,
  "الذاريات": 51,
  "ص": 38,
  "الكهف": 18,
  "البروج": 85,
  "الأنعام": 6,
  "الصف": 61,
  "ابراهيم": 14,
  "الحج": 22,
  "نوح": 71,
  "العنكبوت": 29,
  "الفرقان": 25,
  "التحريم": 66,
  "القمر": 54,
  "فصلت": 41,
      "الليل": 92,
};

describe("قصص الأنبياء والصحابة والأئمة", () => {
  it("يبدأ بقصة النبي محمد ﷺ ثم بقية القصص دون تكرار", () => {
    expect(STORIES[0].id).toBe("prophet-muhammad-ch01");
    expect(STORIES[0].title).toContain("الفصل الأول");
    expect(STORIES[0].group).toBe("sira");
    expect(new Set(STORIES.map((story) => story.id)).size).toBe(STORIES.length);
    expect(STORIES.length).toBeGreaterThanOrEqual(36);
  });

  it("لكل قصة مجموعة معروفة من مجموعات الأيقونات", () => {
    const groupIds = STORY_GROUPS.map((group) => group.id);
    expect(groupIds).toEqual(["sira", "prophets", "quran", "companions", "imams", "hadith", "sahabiyat"]);
    for (const group of STORY_GROUPS) {
      expect(group.title).not.toMatch(hasLatin);
      expect(group.icon.length).toBeGreaterThan(2);
    }
    for (const story of STORIES) {
      expect(groupIds).toContain(story.group);
    }
    expect(STORIES.filter((story) => story.group === "prophets").length).toBeGreaterThanOrEqual(7);
    expect(STORIES.filter((story) => story.group === "sira").length).toBe(28);
  });

  it("لكل قصة مرجع عربي ودرس عربي دون روابط", () => {
    for (const story of STORIES) {
      expect(story.reference.trim()).not.toBe("");
      expect(story.reference).not.toMatch(hasLatin);
      expect(story.title).not.toMatch(hasLatin);
      if (story.lessons) {
        for (const storyLesson of story.lessons) {
          expect(storyLesson.text).not.toMatch(hasLatin);
          expect(storyLesson.application).not.toMatch(hasLatin);
        }
      }
      if (story.icon) expect(story.icon.length).toBeGreaterThan(2);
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
      const expectedKeys = ["group", "id", "pages", "reference", "title", ...(story.icon ? ["icon"] : []), ...(story.lessons ? ["lessons"] : [])].sort();
      expect(Object.keys(story).sort()).toEqual(expectedKeys);
    }
  });

  it("لكل قصة خمس صفحات على الأقل، وكل فصل من السيرة قسم واحد على الأقل", () => {
    for (const story of STORIES) {
      expect(story.pages.length).toBeGreaterThanOrEqual(story.group === "sira" ? 1 : 5);
      for (const page of story.pages) {
        expect(page.text.trim().length).toBeGreaterThan(20);
        expect(page.text).not.toMatch(hasLatin);
        if (page.title) expect(page.title).not.toMatch(hasLatin);
      }
    }
    expect(STORIES.filter((story) => story.group === "sira").reduce((total, story) => total + story.pages.length, 0)).toBeGreaterThanOrEqual(60);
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
