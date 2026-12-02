import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HEART_TOPICS } from "../lib/content/heart-data";
import { HEART_SECTIONS } from "../lib/content/heart-sections";

// حارس قسم أخلاق القلوب: الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء ومقالاتها المؤرشفة، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط وفصول المحاضرة لا يدّعيان شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة،
// وكل مرجع يطابق عنوان المصدر وتاريخه في الصفحة المؤرشفة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("heart-lessons.json");
const FATWAS: { tafsir: Record<string, string>; meta: Record<string, { kind: "fatwa" | "article"; num: string | null; title: string; date: string }> } = read("heart-fatwas.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("heart-hadith.json");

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
const arDigits = (v: string) => v.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
const SOURCE_KEY: Record<string, string[]> = {
  khawf: ["art-4123"],
  rajaa: ["art-4949"],
  rida: ["art-5900", "dar-19333"],
  sabr: ["art-4480", "dar-19292"],
  yaqin: ["art-4120"],
  ubudiyya: ["dar-19334"],
  istiqama: ["art-6792"],
  sakina: ["art-5215"],
  taah: ["art-5399"],
  "hubb-nabi": ["art-4130"],
  tafakkur: ["dar-18004"],
  "ma-man-ahabb": ["art-4355"],
};

describe("أخلاق القلوب", () => {
  it("القسم مسجل وفيه موضوعاته بمعرفاتها", () => {
    expect(HEART_SECTIONS.length).toBe(1);
    expect(HEART_SECTIONS[0].topics).toBe(HEART_TOPICS);
    expect(HEART_TOPICS.map((t) => t.id)).toEqual(["khawf", "rajaa", "rida", "sabr", "yaqin", "ubudiyya", "istiqama", "sakina", "taah", "hubb-nabi", "tafakkur", "ma-man-ahabb"]);
    expect(new Set(HEART_TOPICS.map((t) => t.id)).size).toBe(HEART_TOPICS.length);
  });

  it("الدرس الأساسي مقتطف حرفي من المصادر المؤرشفة، والمرجع يطابق العنوان والتاريخ في الصفحة المؤرشفة", () => {
    for (const topic of HEART_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCE_KEY[topic.id].map((k) => FATWAS.tafsir[k]).join("\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
      const ref = normDigits(topic.lesson.reference);
      expect(ref, topic.id).toMatch(/^دار الإفتاء المصرية، (فتوى (رقم \d+ )?بعنوان|مقال بعنوان) «.+» بتاريخ .+/);
      for (const k of SOURCE_KEY[topic.id]) {
        const page = normDigits(FATWAS.tafsir[k]);
        const title = page.split("\n", 1)[0].replace(/^##\s*/, "").trim();
        expect(ref.includes(title), `${topic.id}: عنوان المصدر ${k} غير موجود في المرجع`).toBe(true);
        const dm = page.match(/تاريخ (?:الفتوى|النشر): (.+?) م/);
        expect(dm, `${topic.id}: ${k} بلا تاريخ مؤرشف`).not.toBeNull();
        const dayFirst = dm![1].replace(/^0/, "");
        expect(ref.includes(dm![1]) || ref.includes(dayFirst), `${topic.id}: تاريخ المصدر ${k} غير موجود في المرجع`).toBe(true);
        const meta = FATWAS.meta[k];
        if (meta.kind === "fatwa" && meta.num) {
          expect(topic.lesson.reference, `${topic.id}: رقم الفتوى ${k} غير موجود في المرجع`).toContain("رقم " + arDigits(meta.num));
        }
      }
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of HEART_TOPICS) {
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
    for (const topic of HEART_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of HEART_TOPICS) {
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
    for (const topic of HEART_TOPICS) {
      for (const p of LESSONS.topics[topic.id].paragraphs) {
        if (p.basis !== "guidance") continue;
        expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
      }
    }
  });

  it("كل موضوع محاضرة في ثلاثة فصول على الأقل، وفقرات الفصول مرسوة أو إرشاد عام نظيف", () => {
    for (const topic of HEART_TOPICS) {
      const l = topic.lecture!;
      expect(l, topic.id).toBeDefined();
      expect(l.chapters.length, topic.id).toBeGreaterThanOrEqual(3);
      const lessonAnchors = anchors(topic.lesson.text);
      const evAnchors = anchors(topic.items.map((i) => i.text).join(" "));
      const src = new Set([...lessonAnchors, ...evAnchors]);
      for (const chapter of l.chapters) {
        for (const p of chapter.paragraphs) {
          if (p.startsWith("إرشاد عام:")) {
            expect(FORBIDDEN_IN_GUIDANCE.test(p), `${topic.id}: ${p.slice(0, 60)}`).toBe(false);
            expect(p).toContain("اسأل عالمًا");
            continue;
          }
          const hits = [...anchors(p)].filter((a) => src.has(a));
          expect(hits.length, `${topic.id} / ${chapter.title}: ${p.slice(0, 60)}`).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });

  it("فقرات الإرشاد العام في الدرس المبسط تبدأ بعنوانها وتدعو لسؤال أهل العلم", () => {
    for (const topic of HEART_TOPICS) {
      for (const p of LESSONS.topics[topic.id].paragraphs) {
        if (p.basis !== "guidance") continue;
        expect(p.text.startsWith("إرشاد عام:"), topic.id).toBe(true);
        expect(p.text).toContain("اسأل عالمًا");
      }
    }
  });
});
