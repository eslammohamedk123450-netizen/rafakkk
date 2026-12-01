import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STORIES } from "../lib/content/stories-data";
import { SIRA_CHAPTERS } from "../lib/content/story-sira";

const ALL_STORIES = [...STORIES, ...SIRA_CHAPTERS];

type ArchivedLesson = { text: string; application: string };
const ARCHIVE: { stories: Record<string, { lessons: ArchivedLesson[] }> } = JSON.parse(
  readFileSync(new URL("../data/source/story-lessons.json", import.meta.url), "utf8")
);

const hasLatin = /[A-Za-z]/;

function lettersOnly(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "")
    .replace(/ٰ/g, "ا")
    .replace(/ـ/g, "")
    .replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "")
    .replace(/[ءأإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");
}

function words(value: string): string[] {
  return value
    .split(/\s+/)
    .map((word) => lettersOnly(word))
    .filter((word) => word.length > 0);
}

function anchors(text: string, size = 3): Set<string> {
  const ws = words(text);
  const out = new Set<string>();
  for (let i = 0; i + size <= ws.length; i++) out.add(ws.slice(i, i + size).join(" "));
  return out;
}

function sentences(text: string): string[] {
  return text.split(/[.!؟?\n:]+/).map((s) => s.trim()).filter((s) => s.length > 0);
}

const ATTRIBUTION = /(قال الله|قال تعالى|قال النبي|قال رسول|روي|رواه|أمر الله|نهى الله|حرم الله|أوجب الله|ابن كثير|البخاري|مسلم|الترمذي|أبو داود|النسائي|ابن ماجه)/;
const FORBIDDEN_IN_APPLICATION = /(قال الله|قال تعالى|قال النبي|قال رسول|رواه|روي عن|حرم الله|أوجب الله|حلال|حرام|واجب شرعًا|فرض عليك|ابن كثير|البخاري|مسلم|الترمذي|أبو داود|النسائي|ابن ماجه|تفسير)/;

describe("الدروس المستفادة من القصص", () => {
  const migrated = Object.keys(ARCHIVE.stories);

  it("الدروس المعروضة في التطبيق هي دروس الأرشيف بالضبط", () => {
    for (const storyId of migrated) {
      const story = ALL_STORIES.find((s) => s.id === storyId);
      expect(story, storyId).toBeDefined();
      expect(story!.lessons, storyId).toEqual(ARCHIVE.stories[storyId].lessons);
    }
  });

  it("كل درس قطعة مفهومة وبلا حروف لاتينية، وسطر التطبيق موجود", () => {
    for (const storyId of migrated) {
      for (const lesson of ARCHIVE.stories[storyId].lessons) {
        expect(lesson.text.length, storyId).toBeGreaterThan(40);
        expect(lesson.application.length, storyId).toBeGreaterThan(20);
        expect(lesson.text).not.toMatch(hasLatin);
        expect(lesson.application).not.toMatch(hasLatin);
      }
    }
  });

  it("كل درس مرتبط بنص قصته بمرساة حرفية واحدة على الأقل", () => {
    for (const storyId of migrated) {
      const story = ALL_STORIES.find((s) => s.id === storyId)!;
      const storyAnchors = anchors(story.pages.map((p) => p.text).join(" "));
      for (const lesson of ARCHIVE.stories[storyId].lessons) {
        const hits = [...anchors(lesson.text)].filter((a) => storyAnchors.has(a));
        expect(hits.length, `${storyId}: درس بلا مرساة في نص القصة: ${lesson.text.slice(0, 50)}`).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it("أي جملة فيها تنسبة دينية صريحة تحمل مرساة حرفية من نص القصة في نفس الجملة", () => {
    for (const storyId of migrated) {
      const story = ALL_STORIES.find((s) => s.id === storyId)!;
      const storyAnchors = anchors(story.pages.map((p) => p.text).join(" "));
      for (const lesson of ARCHIVE.stories[storyId].lessons) {
        for (const sentence of sentences(lesson.text)) {
          if (!ATTRIBUTION.test(sentence)) continue;
          const hits = [...anchors(sentence)].filter((a) => storyAnchors.has(a));
          expect(hits.length, `${storyId}: جملة منسوبة بلا مرساة: ${sentence.slice(0, 60)}`).toBeGreaterThanOrEqual(1);
        }
      }
    }
  });

  it("سطر كيف تطبقها في يومك إرشاد عملي عام بلا تنسبة وبلا ألفاظ أحكام", () => {
    for (const storyId of migrated) {
      for (const lesson of ARCHIVE.stories[storyId].lessons) {
        expect(lesson.application, `${storyId}: ${lesson.application.slice(0, 50)}`).not.toMatch(FORBIDDEN_IN_APPLICATION);
      }
    }
  });
});
