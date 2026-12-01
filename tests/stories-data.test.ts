import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STORIES } from "../lib/content/stories-data";

const hasLatin = /[A-Za-z]/;
const scenesSource = readFileSync(new URL("../lib/stories/scenes.tsx", import.meta.url), "utf8");
const sceneIds = [...scenesSource.matchAll(/"(?:yusuf|cave|musa|maryam|nooh|yunus|ibrahim|sulayman)-\d{2}"/g)]
  .map((match) => match[0].slice(1, -1));

describe("القصص القرآنية المصوّرة", () => {
  it("يحتوي على القصص الثماني المطلوبة دون تكرار", () => {
    expect(STORIES).toHaveLength(8);
    expect(new Set(STORIES.map((story) => story.id)).size).toBe(8);
    expect(STORIES.map((story) => story.id)).toEqual([
      "yusuf",
      "cave",
      "musa-khidr",
      "maryam",
      "nooh",
      "yunus",
      "ibrahim",
      "sulayman",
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
      for (const page of story.pages) {
        expect(page.text.trim().length).toBeGreaterThan(20);
        expect(page.text).not.toMatch(hasLatin);
        expect("url" in page).toBe(false);
        if (story.id === "yusuf") {
          expect("scene" in page).toBe(false);
        } else {
          expect(page.scene).toBeTruthy();
          expect(sceneIds).toContain(page.scene);
          expect(usedScenes.has(page.scene!)).toBe(false);
          usedScenes.add(page.scene!);
        }
      }
    }
    expect(usedScenes.size).toBe(41);
    expect(new Set(sceneIds).size).toBe(47);
  });

  it("لا يحتوي هيكل بيانات القصص على حقول روابط", () => {
    for (const story of STORIES) {
      for (const page of story.pages) {
        expect(Object.keys(page).sort()).toEqual(story.id === "yusuf" ? ["text"] : ["scene", "text"]);
      }
      expect(Object.keys(story).sort()).toEqual(["id", "lesson", "pages", "reference", "title"]);
    }
  });
});
