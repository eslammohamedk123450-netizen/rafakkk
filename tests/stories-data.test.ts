import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STORIES } from "../lib/content/stories-data";
import { STORY_SCENE_IDS } from "../lib/stories/scenes";
import { getQuranVerse } from "../lib/quran";

const hasLatin = /[A-Za-z]/;
const scenesSource = readFileSync(new URL("../lib/stories/scenes.tsx", import.meta.url), "utf8");
const sceneIds = [...scenesSource.matchAll(/"(?:yusuf|cave|musa|maryam|nooh|yunus|ibrahim|sulayman)-\d{2}"/g)]
  .map((match) => match[0].slice(1, -1));

describe("القصص القرآنية المصوّرة", () => {
  it("يحافظ على القصص الموجودة ويضيف لقمان وذا القرنين دون تكرار", () => {
    expect(STORIES).toHaveLength(10);
    expect(new Set(STORIES.map((story) => story.id)).size).toBe(10);
    expect(STORIES.map((story) => story.id)).toEqual([
      "yusuf",
      "cave",
      "musa-khidr",
      "maryam",
      "nooh",
      "yunus",
      "ibrahim",
      "sulayman",
      "luqman",
      "dhu-al-qarnayn",
    ]);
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

  it("لكل قصة خمس صفحات على الأقل، وكل صفحة لها نص عربي ومشهد مستقل", () => {
    const usedScenes = new Set<string>();
    for (const story of STORIES) {
      expect(story.pages.length).toBeGreaterThanOrEqual(5);
      const storyScenes = new Set<string>();
      for (const page of story.pages) {
        expect(page.text.trim().length).toBeGreaterThan(20);
        expect(page.text).not.toMatch(hasLatin);
        expect("url" in page).toBe(false);
        expect(sceneIds).toContain(page.scene);
        expect(storyScenes.has(page.scene)).toBe(false);
        storyScenes.add(page.scene);
        usedScenes.add(page.scene);
      }
    }
    expect(usedScenes.size).toBe(57);
    expect(new Set(sceneIds).size).toBe(57);
    for (const storyId of ["luqman", "dhu-al-qarnayn"]) {
      const story = STORIES.find((item) => item.id === storyId)!;
      const family = storyId === "luqman" ? "luqman-" : "dhulqarnayn-";
      expect(story.pages).toHaveLength(5);
      expect(new Set(story.pages.map((page) => page.scene)).size).toBe(5);
      for (const page of story.pages) {
        expect(STORY_SCENE_IDS).toContain(page.scene);
        expect(page.scene.startsWith(family)).toBe(true);
        expect(page.scene.startsWith("sulayman-")).toBe(false);
        expect(page.scene.startsWith("cave-")).toBe(false);
      }
    }
  });


  it("يقارن كل آية مقتبسة حرفيًا بنص المصحف الذي يقدمه lib/quran", () => {
    const addedStories = STORIES.filter((story) => story.id === "luqman" || story.id === "dhu-al-qarnayn");
    expect(addedStories).toHaveLength(2);
    const surahNumbers: Record<string, number> = { "لقمان": 31, "الكهف": 18 };
    const arabicNumber = (value: string) =>
      Number(value.replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))));
    const versePattern = /﴿([^﴿]*?)﴾ \[سورة (لقمان|الكهف)، الآية ([٠-٩]+)\]/g;

    for (const story of addedStories) {
      let quotedCount = 0;
      for (const page of story.pages) {
        const matches = [...page.text.matchAll(versePattern)];
        expect(matches.length, story.id).toBeGreaterThan(0);
        for (const match of matches) {
          const verseText = match[1];
          const surahNumber = surahNumbers[match[2]];
          const ayahNumber = arabicNumber(match[3]);
          expect(getQuranVerse(surahNumber, ayahNumber)?.text).toBe(verseText);
          quotedCount += 1;
        }
      }
      expect(quotedCount).toBe(story.id === "luqman" ? 8 : 16);
      expect(story.reference).toContain("سورة");
    }
  });

  it("لا يحتوي هيكل بيانات القصص على حقول روابط", () => {
    for (const story of STORIES) {
      for (const page of story.pages) {
        expect(Object.keys(page).sort()).toEqual(["scene", "text"]);
      }
      expect(Object.keys(story).sort()).toEqual(["id", "lesson", "pages", "reference", "title"]);
    }
  });
});
