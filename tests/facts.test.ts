import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FACTS, FACT_CATEGORIES, arabicNumber, factsIn } from "../lib/content/facts-data";
import { buildQuiz } from "../lib/content/facts-quiz";
import { BUILTIN_CONTENT } from "../lib/content/seed";

// مرجع مستقل: ملف المصحف الخام، لا الدوال التي تبني المعلومات.
const raw = JSON.parse(readFileSync(new URL("../assets/quran/quran-data.json", import.meta.url), "utf8")) as {
  surahs: { id: number; name: string; verseCount: number; startPage: number }[];
  pages: [number, number, string][][];
};
const countVerses = (id: number) => raw.pages.flat().filter(([s]) => s === id).length;
const firstPage = (id: number) => raw.pages.findIndex((p) => p.some(([s, a]) => s === id && a === 1)) + 1;

describe("معلومات سريعة: المطابقة للمصدر", () => {
  it("عدد آيات كل سورة وصفحة بدايتها يطابقان إعادة العدّ من نص المصحف", () => {
    expect(raw.surahs).toHaveLength(114);
    for (const s of raw.surahs) {
      const v = FACTS.find((f) => f.id === `verses-${s.id}`);
      const p = FACTS.find((f) => f.id === `page-${s.id}`);
      expect(v?.answer, s.name).toBe(arabicNumber(countVerses(s.id)));
      expect(p?.answer, s.name).toBe(arabicNumber(firstPage(s.id)));
      expect(v?.question).toContain(s.name);
    }
  });
  it("المجاميع: 114 سورة و604 صفحات و6236 آية", () => {
    const get = (id: string) => FACTS.find((f) => f.id === id)?.answer;
    expect(get("total-surahs")).toBe("١١٤");
    expect(get("total-pages")).toBe("٦٠٤");
    expect(get("total-verses")).toBe(arabicNumber(raw.pages.flat().length));
    expect(raw.pages.flat().length).toBe(6236);
  });
  it("عدد مرات الأذكار نص حرفي من سجل حصن المسلم المطابق مع مصدره", () => {
    const adhkar = factsIn("adhkar-counts");
    expect(adhkar.length).toBeGreaterThanOrEqual(15);
    for (const f of adhkar) {
      const rec = BUILTIN_CONTENT.find((r) => `adhkar-${r.id}` === f.id);
      expect(rec, f.id).toBeDefined();
      expect(f.answer).toBe(rec!.repetition);
      expect(f.source).toContain(rec!.sourceReference);
    }
  });
});

const letters = (v: string) =>
  v.replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^ء-ي]+/g, " ").trim();
const SRC = JSON.parse(readFileSync(new URL("../data/source/facts-hadith.json", import.meta.url), "utf8")) as {
  facts: { id: string; category: string; question: string; answer: string; book: string; number: number; reference: string; fullText: string }[];
};

describe("معلومات سريعة: الأحاديث", () => {
  it("كل إجابة حديث مقتطف حرفي من نص الحديث الكامل المحفوظ، وبمرجع كتاب ورقم", () => {
    expect(SRC.facts.length).toBeGreaterThanOrEqual(35);
    const hadithFacts = FACTS.filter((f) => f.id.startsWith("hadith-"));
    expect(hadithFacts).toHaveLength(SRC.facts.length);
    for (const s of SRC.facts) {
      const shown = FACTS.find((f) => f.id === `hadith-${s.id}`);
      expect(shown, s.id).toBeDefined();
      expect(shown!.answer).toBe(s.answer);
      expect(shown!.question).toBe(s.question);
      expect(shown!.source).toBe(s.reference);
      expect(s.reference).toMatch(/^(صحيح البخاري|صحيح مسلم)، حديث [٠-٩]+$/);
      expect(s.fullText.includes(s.answer), s.id).toBe(true);
      expect(` ${letters(s.fullText)} `.includes(` ${letters(s.answer)} `), s.id).toBe(true);
    }
  });
  it("المراجع من الكتابين فقط والفئات الخمس كلها ممثلة", () => {
    const cats = new Set(SRC.facts.map((f) => f.category));
    for (const c of ["arkan", "salah", "sawm", "zakat", "akhlaq"]) expect(cats.has(c), c).toBe(true);
    for (const f of SRC.facts) expect(["bukhari", "muslim"]).toContain(f.book);
  });
});

describe("معلومات سريعة: الجودة", () => {
  it("معرفات وأسئلة فريدة، ولا إنجليزية ولا روابط، ولكل معلومة مصدر", () => {
    expect(FACTS.length).toBeGreaterThanOrEqual(285);
    expect(new Set(FACTS.map((f) => f.id)).size).toBe(FACTS.length);
    expect(new Set(FACTS.map((f) => f.question)).size).toBe(FACTS.length);
    for (const f of FACTS) {
      expect(`${f.question}${f.answer}${f.source}`, f.id).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(f.source.length).toBeGreaterThan(5);
    }
    for (const c of FACT_CATEGORIES) {
      expect(factsIn(c.id).length, c.id).toBeGreaterThan(0);
      expect(c.title + c.sourceNote).not.toMatch(/[A-Za-z]/);
    }
  });
});

describe("معلومات سريعة: الاختبار", () => {
  it("كل سؤال له أربعة خيارات مختلفة، والصحيح واحد وفي مكانه، وثابت بالبذرة", () => {
    for (const cat of ["all", ...FACT_CATEGORIES.map((c) => c.id)] as const) {
      const quiz = buildQuiz(cat, 10, 7);
      expect(quiz.length).toBe(Math.min(10, factsIn(cat).length));
      for (const q of quiz) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.options[q.correctIndex]).toBe(q.fact.answer);
        expect(q.options.filter((o) => o === q.fact.answer)).toHaveLength(1);
        if (cat !== "quran-totals") expect(q.options.length).toBe(4);
      }
      expect(buildQuiz(cat, 10, 7).map((q) => q.fact.id)).toEqual(quiz.map((q) => q.fact.id));
    }
  });
  it("حجم الاختبار لا يتجاوز عدد المعلومات", () => {
    expect(buildQuiz("quran-totals", 50, 1)).toHaveLength(3);
  });
});
