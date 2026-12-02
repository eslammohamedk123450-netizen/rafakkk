import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { WORSHIP_FIQH_TOPICS } from "../lib/content/worship-fiqh-data";
import { TAHARA_SECTIONS } from "../lib/content/tahara-sections";

// حارس قسم المال الحديث: الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء المؤرشفة، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط وفصول المحاضرة لا يدّعيان شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة،
// وكل مرجع يطابق عنوان الفتوى وتاريخها في الصفحة المؤرشفة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("worship-fiqh-lessons.json");
const FATWAS: { tafsir: Record<string, string> } = read("worship-fiqh-fatwas.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("worship-fiqh-hadith.json");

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
  "tayammum-farida": [
    "dar-16540"
  ],
  "masah-khuffain": [
    "dar-19845",
    "dar-19846"
  ],
  "eid-home": [
    "dar-15410"
  ],
  "eid-imam-takbir": [
    "dar-20498"
  ],
  "kusuf-qada": [
    "dar-21695"
  ],
  "tayammum-cold": [
    "dar-16524"
  ],
  "tayammum-dust": [
    "dar-12814"
  ],
  "masah-jawrab": [
    "dar-15037"
  ],
  "janaza-salat": [
    "dar-17767",
    "dar-19963"
  ],
  "masah-jabira": [
    "dar-19673",
    "dar-17418"
  ],
  "imama-nisa": [
    "dar-20057"
  ],
  "imama-fasiq": [
    "dar-11482"
  ],
  "salat-naal": [
    "dar-15999"
  ],
  "libas-dayyiq": [
    "dar-13326",
    "dar-16169"
  ],
  "nafila-jalis": [
    "dar-12487"
  ],
  "qada-kathira": [
    "dar-15576"
  ],
  "jam-matar": [
    "dar-12466"
  ],
  "dua-jamai": [
    "dar-14377"
  ],
  "zuhr-jumua": [
    "dar-13450"
  ],
  "sunna-fajr-qada": [
    "dar-19420"
  ],
  "masajid-adriha": [
    "dar-12405"
  ],
  "tartib-fawait": [
    "dar-20849"
  ],
  "wudu-tilaa": [
    "dar-11890",
    "dar-13886"
  ],
  "lams-mar2a-wudu": [
    "dar-17108"
  ]
};

describe("مسائل الطهارة والصلاة", () => {
  it("القسم مسجل وفيه موضوعاته بمعرفاتها",() => {
    const sec = TAHARA_SECTIONS.find((s) => s.id === "worship-fiqh")!;
    expect(sec.topics).toBe(WORSHIP_FIQH_TOPICS);
    expect(WORSHIP_FIQH_TOPICS.map((t) => t.id)).toEqual(["tayammum-farida", "masah-khuffain", "eid-home", "eid-imam-takbir", "kusuf-qada", "tayammum-cold", "tayammum-dust", "masah-jawrab", "janaza-salat", "masah-jabira", "imama-nisa", "imama-fasiq", "salat-naal", "libas-dayyiq", "nafila-jalis", "qada-kathira", "jam-matar", "dua-jamai", "zuhr-jumua", "sunna-fajr-qada", "masajid-adriha", "tartib-fawait", "wudu-tilaa", "lams-mar2a-wudu"]);
    expect(new Set(WORSHIP_FIQH_TOPICS.map((t) => t.id)).size).toBe(WORSHIP_FIQH_TOPICS.length);
  });

  it("الدرس الأساسي مقتطف حرفي من فتاوى دار الإفتاء المؤرشفة، والمرجع يطابق العنوان والتاريخ في الصفحة المؤرشفة", () => {
    for (const topic of WORSHIP_FIQH_TOPICS) {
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
    for (const topic of WORSHIP_FIQH_TOPICS) {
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
    for (const topic of WORSHIP_FIQH_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of WORSHIP_FIQH_TOPICS) {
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
    for (const topic of WORSHIP_FIQH_TOPICS) {
      for (const p of LESSONS.topics[topic.id].paragraphs) {
        if (p.basis !== "guidance") continue;
        expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
      }
    }
  });

  it("كل موضوع محاضرة في ثلاثة فصول على الأقل، وفقرات الفصول مرسوة أو إرشاد عام نظيف", () => {
    for (const topic of WORSHIP_FIQH_TOPICS) {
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
    for (const topic of WORSHIP_FIQH_TOPICS) {
      for (const p of LESSONS.topics[topic.id].paragraphs) {
        if (p.basis !== "guidance") continue;
        expect(p.text.startsWith("إرشاد عام:"), topic.id).toBe(true);
        expect(p.text).toContain("اسأل عالمًا");
      }
    }
  });
});
