import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SIRA_CHAPTERS } from "../lib/content/story-sira";

const hasLatin = /[A-Za-z]/;
const hasOcrJunk = /[%$@~0-9]/;

type SourceChapter = {
  id: string;
  title: string;
  icon: string;
  sections: { heading: string; text: string; source: string }[];
  ayah?: { text: string; reference: string };
};

const SOURCE: { chapters: SourceChapter[] } = JSON.parse(
  readFileSync(new URL("../data/source/prophet-sira.json", import.meta.url), "utf8")
);

function lettersOnly(value: string): string {
  return value.replace(/[^ء-ي]/g, "");
}

describe("السيرة النبوية: كل فصل قصة مستقلة بأيقونتها وأقسامها", () => {
  it("ثمانية وعشرون فصلًا من النسب إلى الوفاة ثم الصفات", () => {
    expect(SOURCE.chapters).toHaveLength(28);
    expect(SIRA_CHAPTERS).toHaveLength(28);
    expect(SOURCE.chapters[0].title).toContain("نسبه");
    expect(SOURCE.chapters[0].title).toContain("أحوال الجزيرة");
    const titles = SOURCE.chapters.map((chapter) => chapter.title).join(" ");
    expect(titles).toContain("وفاته");
    expect(titles).toContain("صفته");
  });

  it("لكل فصل عنوان عربي وأيقونة ومجموعة السيرة", () => {
    for (const chapter of SIRA_CHAPTERS) {
      expect(chapter.group).toBe("sira");
      expect(chapter.title).not.toMatch(hasLatin);
      expect(chapter.title.startsWith("الفصل ")).toBe(true);
      expect(chapter.icon && chapter.icon.length).toBeGreaterThan(2);
      expect(chapter.reference).not.toMatch(hasLatin);
      expect(chapter.reference).toContain("ابن كثير");
      expect("url" in chapter).toBe(false);
      expect("lesson" in chapter).toBe(false);
    }
    expect(new Set(SIRA_CHAPTERS.map((chapter) => chapter.icon)).size).toBeGreaterThanOrEqual(20);
  });

  it("يطابق كل قسم في المحتوى النص المحفوظ في ملف المصدر حرفيًا", () => {
    for (let index = 0; index < SOURCE.chapters.length; index++) {
      const chapter = SOURCE.chapters[index];
      const story = SIRA_CHAPTERS[index];
      expect(story.id).toBe(chapter.id);
      expect(story.title).toBe(chapter.title);
      expect(story.icon).toBe(chapter.icon);
      expect(story.pages).toHaveLength(chapter.sections.length);
      for (let s = 0; s < chapter.sections.length; s++) {
        const section = chapter.sections[s];
        const page = story.pages[s];
        expect(page.title).toBe(section.heading);
        expect(page.text).toBe(section.text);
        expect(page.text.length).toBeGreaterThan(100);
        expect(lettersOnly(page.text).length).toBeGreaterThan(80);
        expect(page.title).not.toMatch(hasLatin);
        expect(page.text).not.toMatch(hasLatin);
        expect(page.text).not.toMatch(hasOcrJunk);
        if (s === 0 && chapter.ayah) {
          expect(page.ayah).toEqual(chapter.ayah);
        }
      }
    }
  });

  it("يغطي الفصل الأول النسب والنشأة والأهل وأحوال الجزيرة بعناوين المصدر", () => {
    const headings = SOURCE.chapters[0].sections.map((section) => section.heading).join(" ");
    expect(headings).toContain("نسبه");
    expect(headings).toContain("ولادته ورضاعه ونشأته");
    expect(headings).toContain("أولاده");
    expect(headings).toContain("زوجاته");
    expect(headings).toContain("خزاعة");
    expect(SOURCE.chapters[0].sections.some((section) => section.source === "bidaya")).toBe(true);
  });

  it("الفصول مرتبة ترتيبًا زمنيًا متصلًا", () => {
    for (let index = 1; index < SIRA_CHAPTERS.length; index++) {
      expect(SIRA_CHAPTERS[index].id).toBe(`prophet-muhammad-ch${String(index + 1).padStart(2, "0")}`);
    }
  });
});
