import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { NABI_SECTIONS, NABI_TOPICS } from "../lib/content/wasaya-nabi-data";

// حارس وصايا النبي: نص الوصية مقتطف حرفي من حديث مؤرشف، ولكل حديث درجة ومخرِّج، والدرس المبسط يحمل إرشادًا عامًا.
const HADITH: { items: Record<string, { book: string; hadithnumber: number; fullText: string; grades: { name: string; grade: string }[] }> } = JSON.parse(
  readFileSync(new URL("../data/source/wasaya-nabi-hadith.json", import.meta.url), "utf8"),
);
const letters = (v: string) =>
  v.replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا").replace(/[^ء-ي]/g, " ").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
const arDigits = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
const FORBIDDEN_IN_GUIDANCE = /(قال الله|قال تعالى|قال النبي|قال رسول|رواه|روي عن|حرم الله|أوجب الله|حلال|حرام|واجب شرعًا|فرض عليك|ابن كثير|البخاري|مسلم|الترمذي|أبو داود|النسائي|ابن ماجه|تفسير)/;

describe("وصايا النبي", () => {
  it("اثنا عشر موضوعًا في أربعة أقسام بلا تكرار", () => {
    expect(NABI_TOPICS.length).toBe(12);
    expect(NABI_SECTIONS.flatMap((s) => s.topics!.map((t) => t.id)).sort()).toEqual(NABI_TOPICS.map((t) => t.id).sort());
  });
  it("نص الدرس هو الأحاديث المعروضة حرفيًا، وكل حديث موجود في الأرشيف بدرجة ومخرِّج", () => {
    for (const topic of NABI_TOPICS) {
      expect(topic.lesson.text, topic.id).toBe(topic.items.map((i) => i.text).join("\n"));
      for (const item of topic.items) {
        const entry = HADITH.items[item.reference];
        expect(entry, item.reference).toBeDefined();
        expect(arDigits(item.reference)).toContain("حديث " + entry.hadithnumber);
        expect(letters(entry.fullText).includes(letters(item.text)), `${topic.id}: النص غير مطابق`).toBe(true);
        expect(["صحيح", "حسن"]).toContain(item.grade);
        expect(item.gradeBy).toBeTruthy();
        if (!/البخاري|مسلم/.test(item.reference)) {
          const want = item.grade === "صحيح" ? "sahih" : "hasan";
          expect(entry.grades.some((g) => g.name === "Al-Albani" && g.grade.toLowerCase() === want), item.reference).toBe(true);
        }
      }
    }
  });
  it("الدرس المبسط: الوصية أولًا ثم إرشاد عام بفصحى وإحالة، بلا مصدر ولا إنجليزية", () => {
    for (const topic of NABI_TOPICS) {
      const plain = topic.plainLesson.text;
      expect(plain.startsWith("الوصية:\n" + topic.lesson.text), topic.id).toBe(true);
      const guidance = plain.split("إرشاد عام:")[1];
      expect(guidance, topic.id).toContain("اسأل عالمًا أو دار الإفتاء المصرية");
      expect(FORBIDDEN_IN_GUIDANCE.test(guidance), topic.id).toBe(false);
      expect(plain).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(plain).not.toMatch(/سنن|صحيح البخاري|صحيح مسلم/);
    }
  });
});
