import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PROPHET_STORY } from "../lib/content/story-prophet";

const hasLatin = /[A-Za-z]/;

type SourceChapter = {
  id: string;
  title: string;
  parts: { source: string; heading: string; chars: number }[];
  text: string;
};

const SOURCE: { chapters: SourceChapter[]; lesson: string } = JSON.parse(
  readFileSync(new URL("../data/source/prophet-sira.json", import.meta.url), "utf8")
);

function lettersOnly(value: string): string {
  return value.replace(/[^ء-ي]/g, "");
}

describe("سيرة النبي مقسمة إلى فصول منقولة حرفيًا", () => {
  it("يحتوي على فصول كاملة من النسب إلى الوفاة ثم الصفات", () => {
    expect(SOURCE.chapters.length).toBeGreaterThanOrEqual(25);
    expect(PROPHET_STORY.pages.length).toBe(SOURCE.chapters.length);
    expect(SOURCE.chapters[0].title).toContain("نسبه");
    expect(SOURCE.chapters[0].title).toContain("أحوال الجزيرة");
    const lastTitles = SOURCE.chapters.map((chapter) => chapter.title).join(" ");
    expect(lastTitles).toContain("وفاته");
    expect(lastTitles).toContain("صفته");
  });

  it("يطابق كل فصل في المحتوى النص المحفوظ في ملف المصدر حرفيًا", () => {
    for (let index = 0; index < SOURCE.chapters.length; index++) {
      const chapter = SOURCE.chapters[index];
      const page = PROPHET_STORY.pages[index];
      expect(page.title).toBe(chapter.title);
      expect(page.text).toBe(chapter.text);
      expect(page.text.length).toBeGreaterThan(500);
      expect(lettersOnly(page.text).length).toBeGreaterThan(300);
      expect(page.title).not.toMatch(hasLatin);
      expect(page.text).not.toMatch(hasLatin);
    }
  });

  it("يغطي الفصل الأول النسب والنشأة والأهل وأحوال الجزيرة", () => {
    const headings = SOURCE.chapters[0].parts.map((part) => part.heading).join(" ");
    expect(headings).toContain("نسبه");
    expect(headings).toContain("ولادته ورضاعه ونشأته");
    expect(headings).toContain("أولاده");
    expect(headings).toContain("زوجاته");
    expect(headings).toContain("خزاعة");
    expect(SOURCE.chapters[0].parts.some((part) => part.source === "bidaya")).toBe(true);
  });

  it("يبقي الخلاصة والعناوين عربية بلا لاتيني أو روابط", () => {
    expect(PROPHET_STORY.lesson).toBe(SOURCE.lesson);
    expect(PROPHET_STORY.lesson).not.toMatch(hasLatin);
    expect(PROPHET_STORY.title).not.toMatch(hasLatin);
    expect(PROPHET_STORY.reference).not.toMatch(hasLatin);
    expect(JSON.stringify(PROPHET_STORY)).not.toMatch(/https?:\/\//);
  });
});
