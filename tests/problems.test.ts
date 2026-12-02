import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PROBLEMS_TOPICS } from "../lib/content/problems-data";
import { PROBLEMS_SECTIONS } from "../lib/content/problems-sections";

// حارس قسم مشكلتك: كل جواب مقتطف حرفي من فتوى دار الإفتاء المصرية المؤرشفة، ومرجعه رقم الفتوى وتاريخها كما في الأرشيف.
// frames: عبارات تقديم قصيرة تسبق المقتطفات حين يُعرض خلاف بين قولين؛ problem: صياغة المشكلة بلسان السائل حين لا يطابق سؤال المصدر الموقف؛ reference: مرجع كامل حين يتعدد المصدر أو يختلف الناشر.
type Fatwa = { fatwa: number; date: string; question?: string; problem?: string; reference?: string; frames?: string[]; excerpts: string[] };
const SOURCE: { fatwas: Record<string, Fatwa> } = JSON.parse(readFileSync(new URL("../data/source/problems-fatwas.json", import.meta.url), "utf8"));
const AR = "٠١٢٣٤٥٦٧٨٩";
const toArabic = (v: string | number) => String(v).replace(/[0-9]/g, (d) => AR[Number(d)]);

describe("مشكلتك", () => {
  it("القسم مسجل وفيه أربعة وأربعين موضوعًا", () => {
    expect(PROBLEMS_SECTIONS[0].topics?.length).toBe(56);
    expect(PROBLEMS_TOPICS.map((t) => t.id)).toEqual(Object.keys(SOURCE.fatwas));
  });

  it("الجواب حرفي من الفتوى المؤرشفة ومرجعه رقمها وتاريخها", () => {
    for (const topic of PROBLEMS_TOPICS) {
      const f = SOURCE.fatwas[topic.id];
      expect(topic.lesson.text, topic.id).toBe(f.excerpts.map((e, i) => (f.frames?.[i] ?? "") + e).join("\n\n"));
      expect(topic.lesson.reference, topic.id).toBe(f.reference ?? `دار الإفتاء المصرية، فتوى رقم ${toArabic(f.fatwa)} بتاريخ ${toArabic(f.date)}`);
      expect(f.fatwa).toBeGreaterThan(0);
      expect(f.date).toMatch(/\d{4}$/);
    }
  });

  it("المشكلة هي سؤال الفتوى حرفيًا وفيها إرشاد عام واسأل عالمًا", () => {
    for (const topic of PROBLEMS_TOPICS) {
      const f = SOURCE.fatwas[topic.id];
      expect(topic.plainLesson.text.startsWith("المشكلة: " + (f.problem ?? f.question)), topic.id).toBe(true);
      expect(topic.plainLesson.text).toContain("إرشاد عام");
      expect(topic.plainLesson.text).toContain("اسأل عالمًا");
      expect(topic.plainLesson.text).not.toContain("دار الإفتاء");
    }
    const diabetes = PROBLEMS_TOPICS.find((t) => t.id === "diabetes-fast")!;
    expect(diabetes.plainLesson.text).toContain("ليس بديلًا عن الطبيب");
  });

  it("خالٍ من الإنجليزية والروابط", () => {
    for (const topic of PROBLEMS_TOPICS) {
      const all = [topic.title, topic.plainLesson.text, topic.lesson.text, topic.lesson.reference].join("\n");
      expect(all, topic.id).not.toMatch(/[A-Za-z]|https?:|www\./);
    }
  });
});
