import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MONEY_TOPICS } from "../lib/content/money-data";
import { SCHOOL_SECTIONS } from "../lib/content/school-sections";

// حارس موضوعات المعاملات والمال: الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء وقرارات مجمع الفقه الإسلامي الدولي المؤرشفة،
// والأحاديث مطابقة لنسخ الكتب المؤرشفة، والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
type Block = { label: string | null; source: string; excerpts: string[] };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { blocks: Block[]; paragraphs: Paragraph[] }> } = read("money-lessons.json");
const SOURCES: { tafsir: Record<string, string> } = read("money-sources.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("money-hadith.json");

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
const DISAGREEMENT = ["bank-views", "zakat-debt-views"];

describe("المعاملات والمال", () => {
  it("المواضيع مسجلة داخل قسم المعاملات والمال ومعرفاتها فريدة وكل موضوع له دليل", () => {
    const section = SCHOOL_SECTIONS.find((s) => s.id === "sch-money");
    expect(section?.topics?.length).toBe(MONEY_TOPICS.length + 1);
    expect(MONEY_TOPICS.length).toBe(31);
    for (const topic of MONEY_TOPICS) expect(section?.topics?.some((t) => t.id === topic.id), topic.id).toBe(true);
    expect(new Set(MONEY_TOPICS.map((t) => t.id)).size).toBe(MONEY_TOPICS.length);
    for (const topic of MONEY_TOPICS) expect(topic.items.length, topic.id).toBeGreaterThan(0);
  });

  it("الدرس الأساسي مقتطف حرفي من النصوص المؤرشفة", () => {
    for (const topic of MONEY_TOPICS) {
      const blocks = LESSONS.topics[topic.id].blocks;
      const rebuilt =
        blocks.length === 1 && !blocks[0].label
          ? blocks[0].excerpts.join("  ")
          : blocks.map((b) => `${b.label}:\n«${b.excerpts.join("  ")}»`).join("\n\n");
      expect(topic.lesson.text, topic.id).toBe(rebuilt);
      for (const b of blocks) {
        const full = SOURCES.tafsir[b.source]?.replace("«أون لاين: online»", "«أون لاين»");
        expect(full, `${topic.id}: ${b.source}`).toBeDefined();
        for (const e of b.excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
      }
      expect(topic.lesson.reference, topic.id).toMatch(/^(دار الإفتاء المصرية)/);
    }
  });

  it("مسائل الخلاف تعرض كل جهة باسمها ولا يصدر فيها حكم منا", () => {
    for (const id of DISAGREEMENT) {
      const topic = MONEY_TOPICS.find((t) => t.id === id)!;
      const blocks = LESSONS.topics[id].blocks;
      expect(blocks.length, id).toBeGreaterThanOrEqual(2);
      for (const b of blocks) {
        expect(b.label, id).toBeTruthy();
        expect(topic.lesson.text.includes(b.label as string), id).toBe(true);
      }
      expect(topic.plainLesson.text).toContain("إرشاد عام");
      expect(topic.plainLesson.text).toContain("اسأل عالمًا");
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of MONEY_TOPICS) {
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

  it("أرقام صحيح مسلم هي أرقام عبد الباقي المعروفة", () => {
    const expected = new Set(["١٥٩٨", "١٠١", "١٠٢", "١٦٠٥", "٢٦٩٩", "١٠١٥", "١٥٦٣"]);
    const got = MONEY_TOPICS.flatMap((t) => t.items).filter((i) => /صحيح مسلم/.test(i.reference ?? ""));
    for (const i of got) expect(expected.has((i.reference ?? "").replace("صحيح مسلم، حديث ", "")), i.reference).toBe(true);
  });

  it("النص المعروض هو فقرات الأرشيف بالضبط وخالٍ من الإنجليزية والروابط", () => {
    for (const topic of MONEY_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of MONEY_TOPICS) {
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
    for (const topic of MONEY_TOPICS)
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") {
          expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
          expect(p.text.startsWith("إرشاد عام:") && p.text.includes("اسأل عالمًا"), topic.id).toBe(true);
        }
  });
});
