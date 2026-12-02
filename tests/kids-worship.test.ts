import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { KIDS_WORSHIP_TOPICS } from "../lib/content/kids-worship-data";
import { KIDS_WORSHIP_SECTIONS } from "../lib/content/kids-worship-sections";

// حارس قسم عبادات الأطفال: الدروس مقتطفات حرفية من فتاوى دار الإفتاء المؤرشفة،
// والدرس المبسط والفصول لا يدّعيان شيئًا دينيًا إلا بمرساة حرفية من النص المعروض.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("kids-worship-lessons.json");
const TAFSIR: { tafsir: Record<string, string> } = read("kids-worship-tafsir.json");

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
const SOURCE_KEY: Record<string, string[]> = {
  "wudu-kids": ["dar-19533", "dar-21608"],
  "salah-kids": ["dar-19729"],
  "why-salah": ["dar-24086"],
  "siyam-kids": ["dar-20041", "dar-19720"],
  "adhkar-kids": ["dar-20149", "dar-19626"],
  "mosque-adab": ["dar-16283", "dar-11090"],
  "dua-kids": ["dar-17253"],
  "quran-hifz": ["dar-19167"],
  "quran-adab": ["dar-17330"],
  "rahm-kids": ["dar-17375"],
  sidq: ["dar-17166"],
  shukr: ["dar-22283", "dar-17654"],
};

describe("عبادات الأطفال", () => {
  it("القسم مسجل وفيه كل المواضيع", () => {
    expect(KIDS_WORSHIP_SECTIONS.length).toBe(1);
    expect(KIDS_WORSHIP_SECTIONS[0].topics?.length).toBe(Object.keys(SOURCE_KEY).length);
    expect(KIDS_WORSHIP_TOPICS.map((t) => t.id)).toEqual(Object.keys(SOURCE_KEY));
    expect(new Set(KIDS_WORSHIP_TOPICS.map((t) => t.id)).size).toBe(KIDS_WORSHIP_TOPICS.length);
  });

  it("الدرس الأساسي مقتطف حرفي من نصوص دار الإفتاء المؤرشفة", () => {
    for (const topic of KIDS_WORSHIP_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCE_KEY[topic.id].map((k) => TAFSIR.tafsir[k]).join("\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
    }
  });

  it("النص المعروض هو فقرات الأرشيف بالضبط وخالٍ من الإنجليزية والروابط", () => {
    for (const topic of KIDS_WORSHIP_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات الدرس المبسط والفصول تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of KIDS_WORSHIP_TOPICS) {
      const lessonAnchors = anchors(topic.lesson.text);
      const texts = [
        ...LESSONS.topics[topic.id].paragraphs.filter((p) => p.basis !== "guidance").map((p) => p.text),
        ...(topic.lecture?.chapters.flatMap((c) => c.paragraphs) ?? []),
      ];
      for (const t of texts) {
        const hits = [...anchors(t)].filter((a) => lessonAnchors.has(a));
        expect(hits.length, `${topic.id}: ${t.slice(0, 60)}`).toBeGreaterThanOrEqual(2);
        for (const s of sentences(t)) {
          if (!ATTRIBUTION.test(s)) continue;
          const h = [...anchors(s)].filter((a) => lessonAnchors.has(a));
          expect(h.length, `${topic.id}: جملة منسوبة بلا مرساة: ${s.slice(0, 70)}`).toBeGreaterThanOrEqual(1);
        }
      }
    }
  });

  it("فقرات الإرشاد العام بلا تنسبة ولا ألفاظ حكم، وكل موضوع ثلاثة فصول على الأقل", () => {
    for (const topic of KIDS_WORSHIP_TOPICS) {
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
      expect(topic.lecture?.chapters.length ?? 0, topic.id).toBeGreaterThanOrEqual(3);
    }
  });
});
