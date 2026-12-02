import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { WOMEN_TOPICS } from "../lib/content/women-data";
import { FAMILY_SECTIONS } from "../lib/content/family-data";

// حارس قسم الصغار: الدروس الأساسية مقتطفات حرفية من نصوص دار الإفتاء المؤرشفة،
// والأحاديث مطابقة لنسخ الكتب المؤرشفة، والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
type Block = { label: string | null; source: string; excerpts: string[] };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { blocks: Block[]; paragraphs: Paragraph[] }> } = read("women-lessons.json");
const SOURCES: { tafsir: Record<string, string> } = read("women-sources.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("women-hadith.json");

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

describe("قسم أحكام المرأة", () => {
  it("المواضيع مسجلة في قسمها ومعرفاتها فريدة وكل موضوع له دليل ورسمة", () => {
    const section = FAMILY_SECTIONS.find((s) => s.id === "women-fiqh");
    expect(section?.topics?.length).toBe(WOMEN_TOPICS.length);
    expect(new Set(WOMEN_TOPICS.map((t) => t.id)).size).toBe(WOMEN_TOPICS.length);
    for (const topic of WOMEN_TOPICS) {
      expect(topic.items.length, topic.id).toBeGreaterThan(0);
      expect(topic.lesson.reference, topic.id).toMatch(/^دار الإفتاء المصرية، (فتوى (رقم [٠-٩]+ )?بعنوان «.+»|مقال) بتاريخ /);
      expect(topic.lesson.text, topic.id).not.toMatch(/الإفتاء|[A-Za-z]/);
    }
  });

  it("الدرس الأساسي مقتطف حرفي من النصوص المؤرشفة", () => {
    for (const topic of WOMEN_TOPICS) {
      const blocks = LESSONS.topics[topic.id].blocks;
      const rebuilt =
        blocks.length === 1 && !blocks[0].label
          ? blocks[0].excerpts.join("  ")
          : blocks.map((b) => `${b.label}:\n«${b.excerpts.join("  ")}»`).join("\n\n");
      expect(topic.lesson.text, topic.id).toBe(rebuilt);
      for (const b of blocks) {
        const full = SOURCES.tafsir[b.source];
        expect(full, `${topic.id}: ${b.source}`).toBeDefined();
        for (const e of b.excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
      }
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of WOMEN_TOPICS) {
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
    const expected = new Set(["٣٣٥", "١١٤٦", "٣٣٤", "٨٩٠", "١٤٤٤", "١٤٨٤", "١٤٨٣", "٣٣٢", "١٣٤١", "٢١٢٨"]);
    const got = [...new Set(WOMEN_TOPICS.flatMap((t) => t.items).filter((i) => /صحيح مسلم/.test(i.reference ?? "")).map((i) => i.reference ?? ""))];
    expect(got.length).toBe(expected.size);
    for (const r of got) expect(expected.has(r.replace("صحيح مسلم، حديث ", "")), r).toBe(true);
  });

  it("النص المعروض هو فقرات الأرشيف بالضبط وخالٍ من الإنجليزية والروابط", () => {
    for (const topic of WOMEN_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });


  it("فصول الدروس الموسعة ثلاثة على الأقل واقتباساتها حرفية من الأرشيف", () => {
    const QURAN = JSON.parse(readFileSync(new URL("../assets/quran/quran-data.json", import.meta.url), "utf8"));
    const VERSES: string[] = QURAN.pages.flatMap((pg: [number, number, string][]) => pg.map(([, , t]) => words(t).join(" ")));
    const FULLTEXTS = Object.values(HADITH.items).map((h) => words(h.fullText).join(" "));
    for (const topic of WOMEN_TOPICS) {
      if (!topic.lecture) continue;
      expect(topic.lecture.chapters.length, topic.id).toBeGreaterThanOrEqual(3);
      for (const ch of topic.lecture.chapters) {
        if (ch.paragraphs.length > 1) expect(ch.paragraphs[0], `${topic.id}: أول فقرة فيها اقتباس`).not.toContain("«");
        for (const p of ch.paragraphs) {
          expect(p, topic.id).not.toMatch(/حدثنا|أخبرنا|[A-Za-z]|https?:/);
          for (const m of p.matchAll(/«([^»]+)»/g)) {
            const q = words(m[1]).join(" ");
            expect(FULLTEXTS.some((f) => f.includes(q)), `${topic.id}: حديث غير حرفي: ${m[1].slice(0, 40)}`).toBe(true);
          }
          for (const m of p.matchAll(/﴿([^﴾]+)﴾/g)) {
            const q = words(m[1]).join(" ");
            expect(VERSES.some((v) => v.includes(q)), `${topic.id}: آية غير حرفية: ${m[1].slice(0, 40)}`).toBe(true);
          }
        }
      }
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of WOMEN_TOPICS) {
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


  it("لا تكرار لمقتطف داخل كتلة ولا لفقرة داخل درس", () => {
    for (const [tid, topic] of Object.entries(LESSONS.topics)) {
      for (const b of topic.blocks)
        expect(new Set(b.excerpts).size, `${tid}: ${b.source}: مقتطف مكرر في الكتلة`).toBe(b.excerpts.length);
      const texts = topic.paragraphs.map((p) => p.text);
      expect(new Set(texts).size, `${tid}: فقرة مكررة`).toBe(texts.length);
    }
    for (const topic of WOMEN_TOPICS) {
      const paras = topic.plainLesson.text.split("\n\n").filter((x) => x.trim().length > 20);
      expect(new Set(paras).size, `${topic.id}: فقرة مكررة في الدرس المبسط`).toBe(paras.length);
    }
  });

  it("فقرات الإرشاد العام بلا تنسبة ولا ألفاظ حكم", () => {
    for (const topic of WOMEN_TOPICS)
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") {
          expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
          expect(p.text.startsWith("إرشاد عام:") && p.text.includes("اسأل عالمًا"), topic.id).toBe(true);
        }
  });
});
