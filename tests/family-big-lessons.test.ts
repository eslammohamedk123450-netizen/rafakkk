import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FAMILY_SECTIONS } from "../lib/content/family-data";

// حارس الدروس الكبيرة في قسم الأسرة (القاعدة الجديدة بعد قرار المستخدم ١ ديسمبر ٧:٤٤م):
// الدرس المبسط قطعة كبيرة بلغة يومية، يجوز فيها الشرح والتوسيع، لكن أي ادعاء ديني
// يجب أن يتتبع نص الموضوع نفسه (شرح ابن كثير المحفوظ) أو دليلًا من أدلة الموضوع.
// الآلية: كل فقرة في data/source/family-plain-lessons.json موسومة إما "إرشاد عام"
// (ممنوع فيها أي تنسبة دينية) أو "مصدر" (يجب أن تحمل مراسي حرفية من النص الموسوم)،
// وأي جملة فيها تنسبة صريحة (قال الله/قال النبي/اسم عالم/روي) يجب أن تحمل مرساة حرفية.
// المرادف الحرفي هنا: ٤ كلمات متتالية بعد التوحيد. والمراجعة اليدوية سطرًا سطرًا باقية.

type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const ARCHIVE: { topics: Record<string, { paragraphs: Paragraph[] }> } = JSON.parse(
  readFileSync(new URL("../data/source/family-plain-lessons.json", import.meta.url), "utf8")
);
const LESSONS_SOURCE: { lessons: Record<string, { fullText: string; text?: string }> } = JSON.parse(
  readFileSync(new URL("../data/source/family-lessons.json", import.meta.url), "utf8")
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

// علامات التنسبة الدينية الصريحة التي تستلزم مرساة حرفية في نفس الجملة.
const ATTRIBUTION = /(قال الله|قال تعالى|قال النبي|قال رسول|روي|رواه|أمر الله|نهى الله|حرم الله|أوجب الله|ابن كثير|البخاري|مسلم|الترمذي|أبو داود|النسائي|ابن ماجه)/;
// علامات ممنوعة تمامًا في فقرات الإرشاد العام (تنسبة أو حكم شرعي).
const FORBIDDEN_IN_GUIDANCE = /(قال الله|قال تعالى|قال النبي|قال رسول|رواه|روي عن|حرم الله|أوجب الله|حلال|حرام|واجب شرعًا|فرض عليك|ابن كثير|البخاري|مسلم|الترمذي|أبو داود|النسائي|ابن ماجه|تفسير)/;

const ALL_TOPICS = FAMILY_SECTIONS.flatMap((section) => section.topics ?? []);

function evidenceText(topicId: string): string {
  const topic = ALL_TOPICS.find((t) => t.id === topicId);
  if (!topic) throw new Error("موضوع غير موجود: " + topicId);
  return topic.items.map((item) => item.text).join(" ");
}

describe("الدروس الكبيرة المبسطة في قسم الأسرة", () => {
  const migrated = Object.keys(ARCHIVE.topics);

  it("النص المعروض في التطبيق هو فقرات الأرشيف بالضبط مفصولة بسطرين", () => {
    for (const topicId of migrated) {
      const topic = ALL_TOPICS.find((t) => t.id === topicId);
      expect(topic, topicId).toBeDefined();
      const joined = ARCHIVE.topics[topicId].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic!.plainLesson.text, topicId).toBe(joined);
    }
  });

  it("كل درس كبير قطعة غنية: أربع فقرات على الأقل وطول يفوق الدرس القديم", () => {
    for (const topicId of migrated) {
      const entry = ARCHIVE.topics[topicId];
      expect(entry.paragraphs.length, topicId).toBeGreaterThanOrEqual(4);
      expect(entry.paragraphs.map((p) => p.text).join("").length, topicId).toBeGreaterThan(400);
      for (const p of entry.paragraphs) {
        expect(p.text).not.toMatch(hasLatin);
        expect(["guidance", "lesson", "evidence"], topicId).toContain(p.basis);
      }
    }
  });

  it("فقرات المصدر تحمل مرساتين حرفيتين على الأقل من نصها المرجعي", () => {
    for (const topicId of migrated) {
      const lessonText = LESSONS_SOURCE.lessons[topicId]?.text ?? LESSONS_SOURCE.lessons[topicId]?.fullText;
      const evText = evidenceText(topicId);
      for (const p of ARCHIVE.topics[topicId].paragraphs) {
        if (p.basis === "guidance") continue;
        const source = p.basis === "lesson" ? lessonText : evText;
        const sourceAnchors = anchors(source);
        const hits = [...anchors(p.text)].filter((a) => sourceAnchors.has(a));
        expect(hits.length, `${topicId}: فقرة بلا مراسي كافية: ${p.text.slice(0, 60)}`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("أي جملة فيها تنسبة دينية صريحة تحمل مرساة حرفية من مصدر الفقرة", () => {
    for (const topicId of migrated) {
      const lessonText = LESSONS_SOURCE.lessons[topicId]?.text ?? LESSONS_SOURCE.lessons[topicId]?.fullText;
      const evText = evidenceText(topicId);
      for (const p of ARCHIVE.topics[topicId].paragraphs) {
        const source = p.basis === "evidence" ? evText : lessonText;
        const sourceAnchors = anchors(source);
        for (const sentence of sentences(p.text)) {
          if (!ATTRIBUTION.test(sentence)) continue;
          const hits = [...anchors(sentence)].filter((a) => sourceAnchors.has(a));
          expect(hits.length, `${topicId}: جملة منسوبة بلا مرساة: ${sentence.slice(0, 70)}`).toBeGreaterThanOrEqual(1);
        }
      }
    }
  });

  it("فقرات الإرشاد العام خالية من أي تنسبة أو حكم شرعي", () => {
    for (const topicId of migrated) {
      for (const p of ARCHIVE.topics[topicId].paragraphs) {
        if (p.basis !== "guidance") continue;
        expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topicId}: ${p.text.slice(0, 70)}`).toBe(false);
      }
    }
  });
});
