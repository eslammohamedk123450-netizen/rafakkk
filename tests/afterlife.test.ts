import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { AFTERLIFE_TOPICS } from "../lib/content/afterlife-data";
import { AFTERLIFE_SECTIONS } from "../lib/content/afterlife-sections";

// حارس قسم الجنائز والآخرة: الدرس الأساسي مقتطف حرفي من تفسير ابن كثير المؤرشف، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("afterlife-lessons.json");
const TAFSIR: { tafsir: Record<string, string> } = read("afterlife-tafsir.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("afterlife-hadith.json");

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
const SOURCE_KEY: Record<string, string[]> = {"adab-janaza": ["dar-17522"], "naql-mayt": ["dar-11416"], "salat-ghaib": ["dar-16704"], "quran-ala-mawta": ["dar-12527"], "ghusl-kafan": ["dar-17356"], "janaza-prayer": ["dar-17767"], "dafn": ["dar-17042"], "condolence": ["dar-17874"], "condolence-food": ["dar-13223"], "ihdad": ["dar-13047", "dar-19254"], "grave-visit": ["dar-13492"], "benefit-dead": ["dar-18345"], "death-truth": ["ik-3-185"], "grave-life": ["dar-11399"], "mizan": ["ik-101-6"], "tawba": ["dar-11450"], "tawakkul": ["dar-art-5007"], "shukr": ["dar-art-5220"], "ikhlas": ["dar-art-5018"], "dhikr": ["ik-13-28"], "ihtidar": ["dar-16285"]};
const ART = ["hands", "rinse", "face", "arms", "head", "ears", "feet", "pour", "wash", "earth", "pray"];

describe("الجنائز والآخرة وأحوال القلب", () => {
  it("القسم مسجل وفيه واحد وعشرون موضوعًا موزعة على ثلاثة أقسام، والخطوات نصوص حرفية من الأحاديث المؤرشفة ولها رسوم معروفة", () => {
    expect(AFTERLIFE_SECTIONS.length).toBe(3);
    expect(AFTERLIFE_SECTIONS.flatMap((s) => s.topics ?? []).length).toBe(21);
    for (const topic of AFTERLIFE_TOPICS) {
      for (const step of topic.steps ?? []) {
        expect(ART, step.title).toContain(step.art);
        const entry = HADITH.items[step.reference];
        expect(entry, step.reference).toBeDefined();
        expect(words(entry.fullText).join(" ").includes(words(step.text).join(" ")), `${topic.id}: ${step.title}`).toBe(true);
      }
    }
  });

  it("الدرس الأساسي مقتطف حرفي من نص ابن كثير المؤرشف", () => {
    for (const topic of AFTERLIFE_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCE_KEY[topic.id].map((k) => TAFSIR.tafsir[k]).join("\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of AFTERLIFE_TOPICS) {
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
    for (const topic of AFTERLIFE_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of AFTERLIFE_TOPICS) {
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
    for (const topic of AFTERLIFE_TOPICS)
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
  });
});
