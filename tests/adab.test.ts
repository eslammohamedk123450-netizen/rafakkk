import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ADAB_ART_KINDS } from "../lib/adab-art-kinds";
import { ADAB_TOPICS } from "../lib/content/adab-data";
import { ADAB_SECTIONS } from "../lib/content/adab-sections";

// حارس قسم الآداب: الدرس الأساسي مقتطف حرفي من المصدر المؤرشف، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { source: string; excerpts: string[]; paragraphs: Paragraph[] }> } = read("adab-lessons.json");
const SOURCES: { sources: Record<string, string> } = read("adab-sources.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("adab-hadith.json");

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

describe("رسمات الآداب", () => {
  it("لكل موضوع رسمة أصلية معروفة النوع، وكل الأنواع مستخدمة", () => {
    for (const topic of ADAB_TOPICS) {
      expect(topic.art, topic.id).toBeTruthy();
      expect(ADAB_ART_KINDS as readonly string[], topic.id).toContain(topic.art);
    }
    expect(new Set(ADAB_TOPICS.map((t) => t.art)).size).toBe(ADAB_ART_KINDS.length);
  });
});

describe("الآداب", () => {
  it("القسم مسجل وكل موضوع له درس ودليل، ولا يتكرر معرّف", () => {
    const all = ADAB_SECTIONS.flatMap((s) => s.topics ?? []);
    expect(all.length).toBe(ADAB_TOPICS.length);
    expect(new Set(all.map((t) => t.id)).size).toBe(all.length);
    for (const topic of all) expect(topic.items.length, topic.id).toBeGreaterThan(0);
  });

  it("الدرس الأساسي مقتطف حرفي من نص المصدر المؤرشف", () => {
    for (const topic of ADAB_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCES.sources[LESSONS.topics[topic.id].source];
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of ADAB_TOPICS) {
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
    for (const topic of ADAB_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of ADAB_TOPICS) {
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
    for (const topic of ADAB_TOPICS)
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
  });

  it("لا يذكر متن الدروس مؤسسة ولا كتاب شرح، والإحالة الختامية موجودة", () => {
    for (const topic of ADAB_TOPICS) {
      const body = topic.plainLesson.text.replace("اسأل عالمًا أو دار الإفتاء المصرية", "");
      expect(body, topic.id).not.toMatch(/دار الإفتاء|الأزهر|فتوى/);
      expect(topic.plainLesson.text, topic.id).toContain("اسأل عالمًا أو دار الإفتاء المصرية");
      expect(topic.lesson.reference, topic.id).toMatch(/^صحيح (البخاري|مسلم)، حديث [٠-٩]+[أ-ي]?$/);
    }
  });

  it("درس الإرشاد العام يأتي آخر فقرة في كل موضوع", () => {
    for (const topic of ADAB_TOPICS) {
      const ps = LESSONS.topics[topic.id].paragraphs;
      expect(ps[ps.length - 1].basis, topic.id).toBe("guidance");
      expect(ps.filter((p) => p.basis === "guidance").length, topic.id).toBe(1);
    }
  });
});
