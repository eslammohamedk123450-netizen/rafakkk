import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { KIDS_STORIES_TOPICS } from "../lib/content/kids-stories-data";
import { KIDS_STORIES_SECTIONS } from "../lib/content/kids-stories-sections";

// حارس قسم قصص الأطفال: الدرس الأساسي مقتطف حرفي من المصدر المؤرشف (قرآن من بيانات المصحف أو حديث صحيح كامل)،
// وإعادة السرد المبسطة لا تدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض، والعبرة فقرة إرشاد عامة بلا تنسبة ولا ألفاظ حكم،
// ولكل قصة ملاحظة صورة عربية توضح أن الرسم القادم بلا تصوير للأنبياء والصحابة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { source: string; excerpts: string[]; paragraphs: Paragraph[]; imageNote: string }> } = read("kids-stories-lessons.json");
const SOURCES: { sources: Record<string, string> } = read("kids-stories-sources.json");

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const words = (v: string) => v.split(/\s+/).map(letters).filter((w) => w.length > 0);
function anchors(text: string, size = 3): Set<string> {
  const ws = words(text);
  const out = new Set<string>();
  for (let i = 0; i + size <= ws.length; i++) out.add(ws.slice(i, i + size).join(" "));
  return out;
}
const sentences = (t: string) => t.split(/[.!؟?\n:]+/).map((s) => s.trim()).filter((s) => s.length > 0);
const ATTRIBUTION = /(قال الله|قال تعالى|قال النبي|قال رسول|روي|رواه|أمر الله|نهى الله|حرم الله|أوجب الله|ابن كثير|البخاري|مسلم|الترمذي|أبو داود|النسائي|ابن ماجه)/;
const FORBIDDEN_IN_GUIDANCE = /(قال الله|قال تعالى|قال النبي|قال رسول|رواه|روي عن|حرم الله|أوجب الله|حلال|حرام|واجب شرعًا|فرض عليك|ابن كثير|البخاري|مسلم|الترمذي|أبو داود|النسائي|ابن ماجه|تفسير)/;

describe("قصص للأطفال", () => {
  it("القسم مسجل وفيه القصص الثلاثين المتوقعة وكل قصة لها درس ودليل", () => {
    expect(KIDS_STORIES_SECTIONS.length).toBe(1);
    expect(KIDS_STORIES_TOPICS.length).toBe(30);
    expect(KIDS_STORIES_SECTIONS[0].topics?.length).toBe(30);
    expect(new Set(KIDS_STORIES_TOPICS.map((t) => t.id)).size).toBe(30);
    for (const topic of KIDS_STORIES_TOPICS) expect(topic.items.length, topic.id).toBeGreaterThan(0);
  });

  it("الدرس الأساسي مقتطف حرفي من نص المصدر المؤرشف", () => {
    for (const topic of KIDS_STORIES_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCES.sources[LESSONS.topics[topic.id].source];
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
    }
  });

  it("إعادة السرد هي فقرات الأرشيف بالضبط وخالية من الإنجليزية والروابط", () => {
    for (const topic of KIDS_STORIES_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات إعادة السرد تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of KIDS_STORIES_TOPICS) {
      const lessonAnchors = anchors(topic.lesson.text);
      const evAnchors = anchors(topic.items.map((i) => i.text).join(" "));
      for (const p of LESSONS.topics[topic.id].paragraphs) {
        if (p.basis === "guidance") continue;
        const src = p.basis === "lesson" ? lessonAnchors : evAnchors;
        const hits = [...anchors(p.text)].filter((a) => src.has(a));
        expect(hits.length, `${topic.id}: ${p.text.slice(0, 60)}`).toBeGreaterThanOrEqual(2);
        for (const s of sentences(p.text)) {
          if (!ATTRIBUTION.test(s)) continue;
          const h = [...anchors(s)].filter((a) => src.has(a));
          expect(h.length, `${topic.id}: جملة منسوبة بلا مرساة: ${s.slice(0, 70)}`).toBeGreaterThanOrEqual(1);
        }
      }
    }
  });

  it("العبرة فقرة واحدة قصيرة بلا تنسبة ولا ألفاظ حكم", () => {
    for (const topic of KIDS_STORIES_TOPICS) {
      const guidance = LESSONS.topics[topic.id].paragraphs.filter((p) => p.basis === "guidance");
      expect(guidance.length, topic.id).toBe(1);
      const text = guidance[0].text;
      expect(FORBIDDEN_IN_GUIDANCE.test(text), `${topic.id}: ${text.slice(0, 60)}`).toBe(false);
      expect(words(text).length, topic.id).toBeLessThanOrEqual(20);
    }
  });

  it("لكل قصة ملاحظة صورة عربية توضح بلا تصوير للأنبياء والصحابة", () => {
    for (const topic of KIDS_STORIES_TOPICS) {
      const note = topic.imageNote;
      expect(note.length, topic.id).toBeGreaterThan(0);
      expect(note, topic.id).not.toMatch(/[A-Za-z]/);
      expect(note, topic.id).toContain("بلا");
      expect(note, topic.id).toBe(LESSONS.topics[topic.id].imageNote);
    }
  });
});
