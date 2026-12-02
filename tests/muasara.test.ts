import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MUASARA_TOPICS } from "../lib/content/muasara-data";
import { MUASARA_SECTIONS } from "../lib/content/muasara-sections";

// حارس قسم قضايا وفتاوى معاصرة: الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء المؤرشفة، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة، وكل مرجع يطابق عنوان الفتوى وتاريخها في الصفحة المؤرشفة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("muasara-lessons.json");
const FATWAS: { tafsir: Record<string, string> } = read("muasara-fatwas.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("muasara-hadith.json");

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
const normDigits = (v: string) => v.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
const SOURCE_KEY: Record<string, string[]> = {
  crypto: ["dar-14139", "dar-22039"],
  banks: ["dar-20909", "dar-17518"],
  insurance: ["dar-21709", "dar-11967"],
  online: ["dar-22550", "dar-14282"],
  cards: ["dar-11797", "dar-13820"],
  transfers: ["dar-21034"],
  privacy: ["dar-24474", "dar-15586"],
  photo: ["dar-14722", "dar-18654", "dar-19676"],
  games: ["dar-16245", "dar-14932"],
  rent: ["dar-21651", "dar-12048"],
  econtract: ["dar-17106"],
};

describe("قضايا وفتاوى معاصرة", () => {
  it("القسم مسجل وفيه أحد عشر موضوعًا", () => {
    expect(MUASARA_SECTIONS[0].topics?.length).toBe(11);
    expect(MUASARA_TOPICS.map((t) => t.id)).toEqual(["crypto", "banks", "insurance", "online", "cards", "transfers", "privacy", "photo", "games", "rent", "econtract"]);
  });

  it("الدرس الأساسي مقتطف حرفي من فتاوى دار الإفتاء المؤرشفة، والمرجع يطابق العنوان والتاريخ في الصفحة المؤرشفة", () => {
    for (const topic of MUASARA_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCE_KEY[topic.id].map((k) => FATWAS.tafsir[k]).join("\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
      const ref = normDigits(topic.lesson.reference);
      expect(ref, topic.id).toMatch(/^دار الإفتاء المصرية، فتوى (رقم \d+ )?بعنوان «.+» بتاريخ .+/);
      for (const k of SOURCE_KEY[topic.id]) {
        const page = normDigits(FATWAS.tafsir[k]);
        const title = page.split("\n", 1)[0].replace(/^##\s*/, "").trim();
        expect(ref.includes(title), `${topic.id}: عنوان الفتوى ${k} غير موجود في المرجع`).toBe(true);
        const dm = page.match(/تاريخ الفتوى: (.+?) م/);
        expect(dm, `${topic.id}: ${k} بلا تاريخ مؤرشف`).not.toBeNull();
        const dayFirst = dm![1].replace(/^0/, "");
        expect(ref.includes(dm![1]) || ref.includes(dayFirst), `${topic.id}: تاريخ الفتوى ${k} غير موجود في المرجع`).toBe(true);
      }
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of MUASARA_TOPICS) {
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
    for (const topic of MUASARA_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of MUASARA_TOPICS) {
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
    for (const topic of MUASARA_TOPICS) {
      for (const p of LESSONS.topics[topic.id].paragraphs) {
        if (p.basis !== "guidance") continue;
        expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
      }
    }
  });
});
