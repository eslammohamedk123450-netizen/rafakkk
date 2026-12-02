import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MARRIAGE_TOPICS } from "../lib/content/marriage-data";
import { MARRIAGE_SECTIONS } from "../lib/content/marriage-sections";

// حارس قسم الطهارة: الدرس الأساسي مقتطف حرفي من تفسير ابن كثير المؤرشف، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("marriage-lessons.json");
const TAFSIR: { tafsir: Record<string, string> } = read("marriage-tafsir.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("marriage-hadith.json");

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
const SOURCE_KEY: Record<string, string[]> = { "shabka-alternatives": ["dar-18328"], "mahr-ease": ["dar-12643"], kafaa: ["dar-266"], "partner-criteria": ["dar-17635"], istikhara: ["dar-11388"], nazar: ["dar-260"], "khitba-limits": ["dar-17099", "dar-14845", "dar-19203"], "khitba-trust": ["dar-17806"], fatiha: ["dar-13144"], "contract-limits": ["dar-17845", "dar-14845", "dar-17093"], "mahr-basics": ["dar-16485"], "mahr-forms": ["dar-16742"], qaima: ["dar-12509", "dar-12538"], walima: ["dar-16510"], "spouses-rights": ["dar-11472"], "nushuz-shiqaq": ["dar-11719", "dar-art-8303"], "talaq-rules": ["dar-14098"], "girl-guardian": ["dar-11511", "dar-15456"], "families-consent": ["dar-15623", "dar-11423", "dar-14464"], "m-witness": ["dar-17416"], "m-nafaqa": ["dar-16565"], "m-idda": ["dar-16279"] };
const ART = ["hands", "rinse", "face", "arms", "head", "ears", "feet", "pour", "wash", "earth", "pray"];

describe("الخطوبة والزواج", () => {
  it("الأقسام مسجلة وفيها أربعة عشر موضوعًا، والخطوات نصوص حرفية من الأحاديث المؤرشفة ولها رسوم معروفة", () => {
    expect(MARRIAGE_SECTIONS.map((x) => x.topics?.length)).toEqual([4, 5, 2, 5, 3, 3]);
    expect(MARRIAGE_TOPICS.length).toBe(22);
    for (const topic of MARRIAGE_TOPICS) {
      for (const step of topic.steps ?? []) {
        expect(ART, step.title).toContain(step.art);
        const entry = HADITH.items[step.reference];
        expect(entry, step.reference).toBeDefined();
        expect(words(entry.fullText).join(" ").includes(words(step.text).join(" ")), `${topic.id}: ${step.title}`).toBe(true);
      }
    }
  });

  it("الدرس الأساسي مقتطف حرفي من نص ابن كثير المؤرشف", () => {
    for (const topic of MARRIAGE_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCE_KEY[topic.id].map((k) => TAFSIR.tafsir[k]).join("\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of MARRIAGE_TOPICS) {
      for (const item of topic.items.filter((i) => i.type === "hadith")) {
        const entry = HADITH.items[item.reference];
        expect(entry, item.reference).toBeDefined();
        const shown = words(item.text).join(" ");
        const full = words(entry.fullText).join(" ");
        expect(full.includes(shown), `${item.reference}: النص غير مطابق للأرشيف`).toBe(true);
        expect(item.grade && item.gradeBy, item.reference).toBeTruthy();
        if (!/البخاري|مسلم/.test(item.reference)) {
          const wanted = item.grade === "حسن صحيح" ? "hasan sahih" : item.grade === "صحيح" ? "sahih" : "hasan";
          const g = entry.grades.find((x) => x.grade.toLowerCase() === wanted);
          expect(g, `${item.reference}: الدرجة غير موجودة في الأرشيف`).toBeDefined();
        }
      }
    }
  });

  it("النص المعروض هو فقرات الأرشيف بالضبط وخالٍ من الإنجليزية والروابط", () => {
    for (const topic of MARRIAGE_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of MARRIAGE_TOPICS) {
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

  it("فقرات الإرشاد العام بلا تنسبة ولا ألفاظ حكم", () => {
    for (const topic of MARRIAGE_TOPICS)
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
  });
});
