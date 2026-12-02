import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { RAMADAN_TOPICS } from "../lib/content/ramadan-data";
import { RAMADAN_SECTIONS } from "../lib/content/ramadan-sections";

// حارس قسم رمضان والصيام والأعياد: الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء المؤرشفة، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("ramadan-lessons.json");
const TAFSIR: { tafsir: Record<string, string> } = read("ramadan-tafsir.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("ramadan-hadith.json");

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
  "niyyah": ["dar-20063"],
  "mufattirat": ["dar-20358", "dar-11045"],
  "sick-traveler": ["dar-16845"],
  "qada-fidya": ["dar-16825"],
  "intentional": ["dar-16858"],
  "suhoor": ["dar-20065"],
  "taraweeh": ["dar-18383"],
  "qiyam-khatm": ["dar-11077"],
  "qadr": ["dar-14616"],
  "itikaf": ["dar-11544"],
  "zakat-fitr": ["dar-16944"],
  "eid-prayer": ["dar-18445"],
  "takbeer": ["dar-15014"],
  "eid-adab": ["dar-20452"],
  "udhiya-hukm": ["dar-13002"],
  "udhiya-shurut": ["dar-13002"],
  "shawwal": ["dar-16972"],
  "arafah": ["dar-13034"],
  "traveler": ["dar-12674"],
  "traveler-start": ["dar-20205"],
  "ashura": ["dar-21972"],
  "white-days": ["dar-12420"],
  "nafl-qada": ["dar-23940"],
  "siwak-fursha": ["dar-12673"],
  "huqan": ["dar-12661"],
  "tabarrud": ["dar-16946"],
  "hayd": ["dar-16936"],
  "hamil-murdi": ["dar-15912"],
  "qay-balgham": ["dar-13097"],
  "qatra-ayn": ["dar-12483"],
  "jumua-sawm": ["dar-19559"],
  "hijama-dam": ["dar-13036"],
  "dukhan": ["dar-21802"],
  "bakhakh": ["dar-18348"],
  "madmada": ["dar-18354"],
  "baqaya": ["dar-21748"],
  "imsak-time": ["dar-18374", "dar-15916"], "fadl-sawm": ["dar-16798", "dar-20370"], "yaum-shakk": ["dar-16796", "dar-12667"], "shaaban-sawm": ["dar-22462"], "balal": ["dar-20170"], "sawm-dawud": ["dar-19651"], "ithnayn-khamis": ["dar-19840"],
};

describe("رمضان والصيام والأعياد", () => {
  it("القسم مسجل وفيه اثنان وثلاثون موضوعًا في خمسة مجالات", () => {
    expect(RAMADAN_SECTIONS.length).toBe(5);
    expect(RAMADAN_SECTIONS.flatMap((s) => s.topics ?? []).length).toBe(43);
    expect(RAMADAN_TOPICS.map((t) => t.id)).toEqual(["niyyah", "mufattirat", "sick-traveler", "qada-fidya", "intentional", "suhoor", "taraweeh", "qiyam-khatm", "qadr", "itikaf", "zakat-fitr", "eid-prayer", "takbeer", "eid-adab", "udhiya-hukm", "udhiya-shurut", "shawwal", "arafah", "traveler", "traveler-start", "ashura", "white-days", "nafl-qada", "siwak-fursha", "huqan", "tabarrud", "hayd", "hamil-murdi", "qay-balgham", "qatra-ayn", "jumua-sawm", "hijama-dam", "dukhan", "bakhakh", "madmada", "baqaya", "balal", "imsak-time", "fadl-sawm", "yaum-shakk", "shaaban-sawm", "sawm-dawud", "ithnayn-khamis"]);
  });

  it("الدرس الأساسي مقتطف حرفي من نصوص دار الإفتاء المؤرشفة", () => {
    for (const topic of RAMADAN_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCE_KEY[topic.id].map((k) => TAFSIR.tafsir[k]).join("\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of RAMADAN_TOPICS) {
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
    for (const topic of RAMADAN_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of RAMADAN_TOPICS) {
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
    for (const topic of RAMADAN_TOPICS)
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
  });
});
