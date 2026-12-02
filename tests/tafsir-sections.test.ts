import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { FamilySection } from "../lib/content/family-data";
import { SIYAM_SECTIONS } from "../lib/content/siyam-data";
import { ZAKATQ_SECTIONS } from "../lib/content/zakat-quran-data";
import { HAJJQ_SECTIONS } from "../lib/content/hajj-quran-data";
import { QISAS_SECTIONS } from "../lib/content/qisas-data";
import { QQ_SECTIONS } from "../lib/content/qisas-quran-data";
// IMPORTS

// حارس قسم الطهارة: الدرس الأساسي مقتطف حرفي من تفسير ابن كثير المؤرشف، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));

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

const ENTRIES: { slug: string; sections: FamilySection[] }[] = [
  { slug: "siyam", sections: SIYAM_SECTIONS },
  { slug: "zakat-quran", sections: ZAKATQ_SECTIONS },
  { slug: "hajj-quran", sections: HAJJQ_SECTIONS },
  { slug: "qisas", sections: QISAS_SECTIONS },
  { slug: "qisas-quran", sections: QQ_SECTIONS },
  // ENTRIES
];

for (const { slug, sections } of ENTRIES) {
  describe("قسم " + slug, () => {
    const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read(slug + "-lessons.json");
    const TAFSIR: { tafsir: Record<string, string> } = read(slug + "-tafsir.json");
    const ALL = sections.flatMap((x) => x.topics ?? []) as any[];
    it("كل موضوع له درس مولَّد", () => {
      expect(ALL.length).toBeGreaterThan(0);
      for (const t of ALL) expect(LESSONS.topics[t.id], t.id).toBeTruthy();
    });
  it("الدرس الأساسي مقتطف حرفي من نص ابن كثير المؤرشف", () => {
    for (const topic of ALL) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = Object.values(TAFSIR.tafsir).join("\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
    }
  });

  it("النص المعروض هو فقرات الأرشيف بالضبط وخالٍ من الإنجليزية والروابط", () => {
    for (const topic of ALL) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("مراسي حرفية في فقرات المصدر، وجمل منسوبة بمراسيها، والإرشاد بلا ألفاظ حكم وفيه الإحالة تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of ALL) {
      const lessonAnchors = anchors(topic.lesson.text);
      const evAnchors = anchors(topic.items.map((i: any) => i.text).join(" "));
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
    for (const topic of ALL)
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
  });
  });
}
