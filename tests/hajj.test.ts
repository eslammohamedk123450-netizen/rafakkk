import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HAJJ_TOPICS } from "../lib/content/hajj-data";
import { HAJJ_SECTIONS } from "../lib/content/hajj-sections";

// حارس قسم الحج والعمرة والمناسك: الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء المؤرشفة، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط لا يدّعي شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("hajj-lessons.json");
const TAFSIR: { tafsir: Record<string, string> } = read("hajj-tafsir.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("hajj-hadith.json");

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
  "types": [
    "dar-17217"
  ],
  "tarwiya": [
    "dar-17207"
  ],
  "arafa-day": [
    "dar-17207"
  ],
  "muzdalifa-steps": [
    "dar-17207"
  ],
  "nahr-day": [
    "dar-17207"
  ],
  "tashreeq": [
    "dar-17207"
  ],
  "umra-hukm": [
    "dar-18813"
  ],
  "umra-sunan": [
    "dar-19056"
  ],
  "ihram-clothes": [
    "dar-19261"
  ],
  "talbiya": [
    "dar-23922"
  ],
  "mahzurat": [
    "dar-23945"
  ],
  "tawaf": [
    "dar-19166"
  ],
  "tawaf-wajibat": [
    "dar-20651"
  ],
  "sai": [
    "dar-19822",
    "dar-19474"
  ],
  "crowd": [
    "dar-18251",
    "dar-23950"
  ],
  "wuquf": [
    "dar-11142",
    "dar-21922"
  ],
  "mabit": [
    "dar-18822"
  ],
  "tawkil": [
    "dar-20820"
  ],
  "missed-ramy": [
    "dar-24013"
  ],
  "hady-time": [
    "dar-18726"
  ],
  "hady-eat": [
    "dar-21896"
  ],
  "tahallul": [
    "dar-20694"
  ],
  "wada": [
    "dar-12624"
  ],
  "fidya-time": [
    "dar-18772"
  ],
  "nasi": [
    "dar-11114"
  ],
  "cover-head": [
    "dar-22315"
  ],
  "multi-kaffara": [
    "dar-20696"
  ],
  "niqab": [
    "dar-15057"
  ],
  "hayd-tawaf": [
    "dar-12784"
  ],
  "shak": [
    "dar-20702"
  ],
  "safar": [
    "dar-12507",
    "dar-17708"
  ],
  "hair": [
    "dar-19274"
  ],
  "niyaba": [
    "dar-17132"
  ],
  "loan": [
    "dar-14626",
    "dar-14694"
  ],
  "ramy-sabaa": ["dar-18965"],
  "ghusl-ihram": ["dar-18660"],
  "fadl-makka": ["dar-19162"],
  "rakataa-tawaf": ["dar-18702"],
  "miqat-madina": ["dar-23958"],
  "ihram-makka": ["dar-21699"],
  "ihram-qabl-miqat": ["dar-16108"],
  "miqat-niyaba": ["dar-23255"],
  "hadiri-haram": ["dar-20681"],
  "qudum-arafa": ["dar-18817"],
  "tawaf-adwar": ["dar-18881"],
  "mal-ghayr": ["dar-11359"],
  "hajjatan": ["dar-23257"],
  "hajj-umra-maytan": ["dar-20563"],
  "umra-awqat": ["dar-19419"],
  "umra-arkan": ["dar-20047"],
  "mutamatti-bayn": ["dar-20684"],
  "takrar-umra": ["dar-12703"],
  "umra-baad-hajj": ["dar-20833"],
  "tamattu-niyaba": ["dar-14339"],
  "istitaa": ["dar-19630"],
  "ziyarat-madina": ["dar-17257"],
  "mawaqit": ["dar-23944"],
  "hikam-hajj": ["dar-20554"],
  "adab-hajj": ["dar-17243"],
  "udhiya": ["dar-13002"],
  "qasr-hajj": ["dar-16078"],
  "tamattu-inqitaa": ["dar-20664"],
  "taghyir-nusuk": ["dar-20822"],
  "wada-haid": ["dar-20832"],
  "anwaa-tawaf": ["dar-18882"]
};

describe("الحج والعمرة والمناسك", () => {
  it("القسم مسجل وفيه كل المواضيع", () => {
    expect(HAJJ_SECTIONS.reduce((n, s) => n + (s.topics?.length ?? 0), 0)).toBe(67);
    expect(HAJJ_TOPICS.map((t) => t.id)).toEqual(["types", "tarwiya", "arafa-day", "muzdalifa-steps", "nahr-day", "tashreeq", "umra-hukm", "umra-sunan", "ihram-clothes", "talbiya", "mahzurat", "tawaf", "tawaf-wajibat", "sai", "crowd", "wuquf", "mabit", "tawkil", "missed-ramy", "hady-time", "hady-eat", "tahallul", "wada", "fidya-time", "nasi", "cover-head", "multi-kaffara", "niqab", "hayd-tawaf", "shak", "safar", "hair", "niyaba", "loan", "ramy-sabaa", "ghusl-ihram", "fadl-makka", "rakataa-tawaf", "miqat-madina", "qudum-arafa", "tawaf-adwar", "mal-ghayr", "hajjatan", "hajj-umra-maytan", "umra-awqat", "umra-arkan", "mutamatti-bayn", "takrar-umra", "umra-baad-hajj", "tamattu-niyaba", "istitaa", "ziyarat-madina", "mawaqit", "hikam-hajj", "adab-hajj", "udhiya", "qasr-hajj", "tamattu-inqitaa", "taghyir-nusuk", "wada-haid", "anwaa-tawaf", "ihram-makka", "ihram-qabl-miqat", "miqat-niyaba", "hadiri-haram"]);
  });

  it("الدرس الأساسي مقتطف حرفي من نصوص دار الإفتاء المؤرشفة", () => {
    for (const topic of HAJJ_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCE_KEY[topic.id].map((k) => TAFSIR.tafsir[k]).join("\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of HAJJ_TOPICS) {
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
    for (const topic of HAJJ_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\n\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of HAJJ_TOPICS) {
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
    for (const topic of HAJJ_TOPICS)
      for (const p of LESSONS.topics[topic.id].paragraphs)
        if (p.basis === "guidance") expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
  });
});
