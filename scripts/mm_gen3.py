# -*- coding: utf-8 -*-
"""Write sections file, app page, guard test, and register the section in explore + search."""
import io, json

# 1) sections file
io.open("lib/content/modern-money-sections.ts", "w", encoding="utf-8").write('''import type { FamilySection } from "./family-data";
import { MODERN_MONEY_TOPICS } from "./modern-money-data";

export const MODERN_MONEY_SECTIONS: FamilySection[] = [
  {
    id: "modern-money",
    title: "المال الحديث",
    description: "البنوك والشهادات والصناديق والتأمين والعمل والتجارة الإلكترونية، من فتاوى دار الإفتاء المصرية.",
    topics: MODERN_MONEY_TOPICS,
  },
];
''')

# 2) app page
io.open("app/modern-money.tsx", "w", encoding="utf-8").write('''import { SectionBrowser } from "@/components/section-browser";
import { MODERN_MONEY_SECTIONS } from "@/lib/content/modern-money-sections";

export default function ModernMoneyScreen() {
  return (
    <SectionBrowser
      sections={MODERN_MONEY_SECTIONS}
      title="المال الحديث"
      subtitle="البنوك والشهادات والصناديق والتأمين والعمل والتجارة الإلكترونية، من فتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
''')

# 3) guard test
io.open("tests/modern-money.test.ts", "w", encoding="utf-8").write('''import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MODERN_MONEY_TOPICS } from "../lib/content/modern-money-data";
import { MODERN_MONEY_SECTIONS } from "../lib/content/modern-money-sections";

// حارس قسم المال الحديث: الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء المؤرشفة، والأحاديث مطابقة لنسخ الكتب المؤرشفة،
// والدرس المبسط وفصول المحاضرة لا يدّعيان شيئًا دينيًا إلا بمرساة حرفية من النص المعروض أو من الأدلة،
// وكل مرجع يطابق عنوان الفتوى وتاريخها في الصفحة المؤرشفة.
type Paragraph = { text: string; basis: "guidance" | "lesson" | "evidence" };
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { topics: Record<string, { excerpts: string[]; paragraphs: Paragraph[] }> } = read("modern-money-lessons.json");
const FATWAS: { tafsir: Record<string, string> } = read("modern-money-fatwas.json");
const HADITH: { items: Record<string, { fullText: string; grades: { name: string; grade: string }[] }> } = read("modern-money-hadith.json");

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const words = (v: string) => v.split(/\\s+/).map(letters).filter((w) => w.length > 0);
function anchors(text: string, size = 3): Set<string> {
  const ws = words(text);
  const out = new Set<string>();
  for (let i = 0; i + size <= ws.length; i++) out.add(ws.slice(i, i + size).join(" "));
  return out;
}
const sentences = (t: string) => t.split(/[.!؟?\\n:]+/).map((s) => s.trim()).filter((s) => s.length > 0);
const ATTRIBUTION = /(قال الله|قال تعالى|قال النبي|قال رسول|روي|رواه|أمر الله|نهى الله|حرم الله|أوجب الله|ابن كثير|البخاري|مسلم|الترمذي|أبو داود|النسائي|ابن ماجه)/;
const FORBIDDEN_IN_GUIDANCE = /(قال الله|قال تعالى|قال النبي|قال رسول|رواه|روي عن|حرم الله|أوجب الله|حلال|حرام|واجب شرعًا|فرض عليك|ابن كثير|البخاري|مسلم|الترمذي|أبو داود|النسائي|ابن ماجه|تفسير)/;
const normDigits = (v: string) => v.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
const SOURCE_KEY: Record<string, string[]> = {
  "bank-profit": ["dar-17085"],
  funds: ["dar-17171", "dar-17568"],
  "insurance-kinds": ["dar-12166", "dar-22171"],
  "insurance-life": ["dar-20758"],
};

describe("المال الحديث", () => {
  it("القسم مسجل وفيه موضوعاته الأربعة بمعرفاتها", () => {
    expect(MODERN_MONEY_SECTIONS.length).toBe(1);
    expect(MODERN_MONEY_SECTIONS[0].topics).toBe(MODERN_MONEY_TOPICS);
    expect(MODERN_MONEY_TOPICS.map((t) => t.id)).toEqual(["bank-profit", "funds", "insurance-kinds", "insurance-life"]);
    expect(new Set(MODERN_MONEY_TOPICS.map((t) => t.id)).size).toBe(MODERN_MONEY_TOPICS.length);
  });

  it("الدرس الأساسي مقتطف حرفي من فتاوى دار الإفتاء المؤرشفة، والمرجع يطابق العنوان والتاريخ في الصفحة المؤرشفة", () => {
    for (const topic of MODERN_MONEY_TOPICS) {
      const excerpts = LESSONS.topics[topic.id].excerpts;
      expect(topic.lesson.text, topic.id).toBe(excerpts.join("  "));
      const full = SOURCE_KEY[topic.id].map((k) => FATWAS.tafsir[k]).join("\\n");
      for (const e of excerpts) expect(full.includes(e), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
      const ref = normDigits(topic.lesson.reference);
      expect(ref, topic.id).toMatch(/^دار الإفتاء المصرية، فتوى (رقم \\d+ )?بعنوان «.+» بتاريخ .+/);
      for (const k of SOURCE_KEY[topic.id]) {
        const page = normDigits(FATWAS.tafsir[k]);
        const title = page.split("\\n", 1)[0].replace(/^##\\s*/, "").trim();
        expect(ref.includes(title), `${topic.id}: عنوان الفتوى ${k} غير موجود في المرجع`).toBe(true);
        const dm = page.match(/تاريخ الفتوى: (.+?) م/);
        expect(dm, `${topic.id}: ${k} بلا تاريخ مؤرشف`).not.toBeNull();
        const dayFirst = dm![1].replace(/^0/, "");
        expect(ref.includes(dm![1]) || ref.includes(dayFirst), `${topic.id}: تاريخ الفتوى ${k} غير موجود في المرجع`).toBe(true);
      }
    }
  });

  it("نص كل حديث معروض موجود كما هو في النسخة الكاملة، وله درجة ومخرِّج، وصحيحَي البخاري ومسلم لا يحتاجان درجة", () => {
    for (const topic of MODERN_MONEY_TOPICS) {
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
    for (const topic of MODERN_MONEY_TOPICS) {
      const joined = LESSONS.topics[topic.id].paragraphs.map((p) => p.text).join("\\n\\n");
      expect(topic.plainLesson.text, topic.id).toBe(joined);
      expect(topic.plainLesson.text).not.toMatch(/[A-Za-z]|https?:|www\\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
    }
  });

  it("فقرات المصدر تحمل مراسي حرفية، والجمل المنسوبة تحمل مرساة في نفس الجملة", () => {
    for (const topic of MODERN_MONEY_TOPICS) {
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
    for (const topic of MODERN_MONEY_TOPICS) {
      for (const p of LESSONS.topics[topic.id].paragraphs) {
        if (p.basis !== "guidance") continue;
        expect(FORBIDDEN_IN_GUIDANCE.test(p.text), `${topic.id}: ${p.text.slice(0, 60)}`).toBe(false);
      }
    }
  });

  it("كل موضوع محاضرة في ثلاثة فصول على الأقل، وفقرات الفصول مرسوة أو إرشاد عام نظيف", () => {
    for (const topic of MODERN_MONEY_TOPICS) {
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
    for (const topic of MODERN_MONEY_TOPICS) {
      for (const p of LESSONS.topics[topic.id].paragraphs) {
        if (p.basis !== "guidance") continue;
        expect(p.text.startsWith("إرشاد عام:"), topic.id).toBe(true);
        expect(p.text).toContain("اسأل عالمًا");
      }
    }
  });
});
''')

# 4) explore.tsx registration (after the muasara entry)
ex = io.open("app/(tabs)/explore.tsx", encoding="utf-8").read()
anchor = '{ title: "قضايا وفتاوى معاصرة", subtitle: "العملات الرقمية والبنوك والتأمين والعمل أونلاين والألعاب الإلكترونية وغيرها من فتاوى دار الإفتاء", icon: "scale-balance", route: "/muasara" },'
assert anchor in ex
ex = ex.replace(anchor, anchor + '\n    { title: "المال الحديث", subtitle: "البنوك والشهادات والصناديق والتأمين والعمل والتجارة الإلكترونية من فتاوى دار الإفتاء", icon: "cash-multiple", route: "/modern-money" },')
io.open("app/(tabs)/explore.tsx", "w", encoding="utf-8").write(ex)

# 5) search index registration
si = io.open("lib/search/index.ts", encoding="utf-8").read()
imp = 'import { MUASARA_SECTIONS } from "../content/muasara-sections";'
assert imp in si
si = si.replace(imp, imp + '\nimport { MODERN_MONEY_SECTIONS } from "../content/modern-money-sections";')
entry = '{ route: "/muasara", sections: MUASARA_SECTIONS },'
assert entry in si
si = si.replace(entry, entry + '\n  { route: "/modern-money", sections: MODERN_MONEY_SECTIONS },')
io.open("lib/search/index.ts", "w", encoding="utf-8").write(si)
print("ok")
