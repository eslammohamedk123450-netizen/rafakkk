import { describe, expect, it } from "vitest";
import { IMAM_MISTAKES_SECTIONS } from "../lib/content/imam-mistakes-data";

// حارس قسم «ماذا تفعل لو كنت إمامًا؟»: درس مبسط أولًا، ثم أدلة، ثم شرح فقهي بمرجعه،
// بلا أسماء مؤسسات ولا روابط داخل النص، وبلا حروف لاتينية في ما يقرأه المستخدم.
const latin = /[A-Za-z]/;
const url = /https?:|www\.|\.com|\.org/i;
const INSTITUTIONS = /(دار الإفتاء|الأزهر|الأوقاف|مجمع البحوث)/;

const topics = IMAM_MISTAKES_SECTIONS.flatMap((section) => section.topics ?? []);

describe("قسم ماذا تفعل لو كنت إمامًا", () => {
  it("أربعة أقسام وسبعة عشر موضوعًا بمعرّفات فريدة", () => {
    expect(IMAM_MISTAKES_SECTIONS).toHaveLength(4);
    expect(topics).toHaveLength(17);
    expect(new Set(topics.map((t) => t.id)).size).toBe(17);
    for (const section of IMAM_MISTAKES_SECTIONS) {
      expect(section.title).not.toMatch(latin);
      expect(section.description).not.toMatch(latin);
      expect(section.topics?.length ?? 0).toBeGreaterThan(0);
    }
  });

  it("كل موضوع له درس مبسط وشرح بمرجعه وأدلته", () => {
    for (const topic of topics) {
      expect(topic.title, topic.id).not.toMatch(latin);
      expect(topic.plainLesson.text.length, topic.id).toBeGreaterThan(80);
      expect(topic.lesson.text.length, topic.id).toBeGreaterThan(80);
      expect(topic.lesson.reference.trim().length, topic.id).toBeGreaterThan(0);
      expect(Array.isArray(topic.items), topic.id).toBe(true);
      for (const item of topic.items) {
        expect(item.text.trim().length, topic.id).toBeGreaterThan(10);
        expect(item.reference.trim().length, topic.id).toBeGreaterThan(0);
        if (item.type === "hadith") {
          expect(item.grade, topic.id).toBeTruthy();
          expect(item.gradeBy, topic.id).toBeTruthy();
        }
      }
    }
  });

  it("النص المعروض عربي خالٍ من اللاتينية والروابط وأسماء المؤسسات", () => {
    for (const topic of topics) {
      const shown = [topic.title, topic.plainLesson.text, topic.lesson.text, topic.lesson.reference, ...topic.items.map((i) => i.text)];
      for (const value of shown) {
        expect(value, topic.id).not.toMatch(latin);
        expect(value, topic.id).not.toMatch(url);
        expect(value, topic.id).not.toMatch(INSTITUTIONS);
      }
    }
  });

  it("الدرس المبسط مقسّم إلى فقرات ويبدأ بوصف الموقف أو القاعدة", () => {
    for (const topic of topics) {
      const paragraphs = topic.plainLesson.text.split("\n\n").filter(Boolean);
      expect(paragraphs.length, topic.id).toBeGreaterThan(1);
      expect(paragraphs.at(-1), topic.id).toMatch(/إرشاد عام|قاعدة|تنبيه/);
    }
  });
});
