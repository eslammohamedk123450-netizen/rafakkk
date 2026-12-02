import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PRAYER_DETAIL_TOPICS } from "../lib/content/prayer-detail-data";
import { PRAYER_DETAIL_SECTIONS } from "../lib/content/prayer-detail-sections";

// حارس قسم الصلاة تفصيليًا: الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء المؤرشفة، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("prayer-detail-lessons.json");
const TAFSIR: { tafsir: Record<string, string> } = read("prayer-detail-tafsir.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("prayer-detail-hadith.json");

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
  "sahw-shak": ["dar-17967"],
  qasr: ["dar-22385", "dar-11050"],
  jam: ["dar-16445", "dar-12571"],
  "sick-prayer": ["dar-17644"],
  jumua: ["dar-14809", "dar-19252", "dar-16453"],
  jamaa: ["dar-15713", "dar-16453"],
  masbooq: ["dar-17443", "dar-14238"],
  rawatib: ["dar-17478", "dar-17492"],
  tumanina: ["dar-17528"],
  transport: ["dar-15018", "dar-17190"],
  "sujud-tilawa": ["dar-22162", "dar-16497", "dar-16780"],
  "makraoh-times": ["dar-11593"],
  "salat-al-duha": ["dar-20135", "dar-18032"],
  "shak-waqt": ["dar-22009"],
  "witr-naqd": ["dar-21574"],
  "eid-prayer": ["dar-18445"],
  "ghusl-jumua": ["dar-17473"],
  "sujud-dua": ["dar-12854"],
  "jam-matar": ["dar-17678"],
  "tabkir-jumua": ["dar-19994"],
  "insat-khutba": ["dar-21862"],
  "qasr-bidaya": ["dar-18697"],
  "ziyarat-qubur-jumua": ["dar-17289"],
  "salat-kusuf": ["dar-17674"],
  "qunut-fajr": ["dar-16423"],
  "witr-akhir-layl": ["dar-21574", "dar-17798"],
  "duha-adad": ["dar-19883", "dar-19917"],
  "sunnat-wudu": ["dar-18428"],
  "qiyam-maa-imam": ["dar-11077"],
  "ashr-awakhir": ["dar-16715", "dar-11079"],
  "dua-qiyam-layl": ["dar-17033"],
  "qiyam-layl": ["dar-17123"],
  "taraweeh": ["dar-18383"],
  "istikhara": ["dar-11388"],
  "salat-hajah": ["dar-22483"],
  "salat-tasabih": ["dar-16945"],
  "nawafil-asbab": ["dar-17114"],
};

describe("الصلاة تفصيليًا", () => {
  it("القسم مسجل وفيه خمسة عشر موضوعًا موزعة على أربعة أقسام", () => {
    expect(PRAYER_DETAIL_TOPICS.map((t) => t.id)).toEqual(["sahw-shak", "qasr", "jam", "sick-prayer", "jumua", "jamaa", "masbooq", "rawatib", "tumanina", "transport", "sujud-tilawa", "makraoh-times", "salat-al-duha", "shak-waqt", "witr-naqd", "eid-prayer", "ghusl-jumua", "sujud-dua", "jam-matar", "tabkir-jumua", "insat-khutba", "qasr-bidaya", "ziyarat-qubur-jumua", "salat-kusuf", "qunut-fajr", "qiyam-layl", "taraweeh", "istikhara", "salat-hajah", "salat-tasabih", "nawafil-asbab", "witr-akhir-layl", "duha-adad", "sunnat-wudu", "qiyam-maa-imam", "ashr-awakhir", "dua-qiyam-layl"]);
    expect(PRAYER_DETAIL_SECTIONS.length).toBe(4);
    expect(PRAYER_DETAIL_SECTIONS.reduce((n, sec) => n + (sec.topics?.length ?? 0), 0)).toBe(37);
  });

  it("الدرس الأساسي مقتطف حرفي من نصوص دار الإفتاء المؤرشفة", () => {
    for (const topic of PRAYER_DETAIL_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCE_KEY[topic.id].map((k) => TAFSIR.tafsir[k]).join("\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of PRAYER_DETAIL_TOPICS) {
      for (const item of topic.items.filter((i) => i.type === "hadith")) {
        const entry = HADITH.items[item.reference];
        expect(entry, item.reference).toBeDefined();
        const shown = words(item.text).join(" ");
        const full = words(entry.fullText).join(" ");
        expect(full.includes(shown), `${item.reference}: النص غير مطابق للأرشيف`).toBe(true);
        expect(item.grade && item.gradeBy, item.reference).toBeTruthy();
        if (!/البخاري|مسلم/.test(item.reference)) {
          const wanted = item.grade === "حسن صحيح" ? "hasan sahih" : item.grade === "صحيح" ? "sahih" : item.grade === "ضعيف" ? "daif" : "hasan";
          const g = entry.grades.find((x) => x.grade.toLowerCase() === wanted);
          expect(g, `${item.reference}: الدرجة غير موجودة في الأرشيف`).toBeDefined();
        }
      }
    }
  });

  it("النص المعروض هو فقرات الأرشيف بالضبط وخالٍ من الإنجليزية والروابط", () => {
    for (const topic of PRAYER_DETAIL_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of PRAYER_DETAIL_TOPICS) {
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
    for (const topic of PRAYER_DETAIL_TOPICS)
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
  });
});
