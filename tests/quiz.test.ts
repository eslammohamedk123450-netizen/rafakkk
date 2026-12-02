import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { QUIZ_QUESTIONS } from "../lib/content/quiz-data";
import { SEERAH_MADANI_TOPICS } from "../lib/content/seerah-madani-data";
import { SEERAH_MAKKI_TOPICS } from "../lib/content/seerah-data";
import { QURAN_SURAHS, getQuranVerse } from "../lib/quran";
import { POINTS_PER_CORRECT, buildSession, levelFor, playerForQuestion, scoreAnswer, winners } from "../lib/quiz/logic";

const FACTS: Record<string, { fullText: string }> = Object.fromEntries(
  (JSON.parse(readFileSync(new URL("../data/source/facts-hadith.json", import.meta.url), "utf8")).facts as { id: string; fullText: string }[]).map((f) => [f.id, f]),
);
function letters(v: string) {
  return v.replace(/ٰ/g, "ا").replace(/[ً-ْ]/g, "").replace(/ـ/g, "").replace(/ٱ/g, "ا").replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const arDigits = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

// نص السيرة المعروض كله، لمطابقة المقتطفات حرفيًا.
const SEERAH_TEXT = letters(
  [...SEERAH_MAKKI_TOPICS, ...SEERAH_MADANI_TOPICS]
    .flatMap((t) => [t.plainLesson.text, ...(t.lecture?.chapters.flatMap((c) => c.paragraphs) ?? [])])
    .join(" "),
);

describe("اختبار العائلة: الأسئلة", () => {
  it("مائة سؤال على الأقل في ثلاثة أقسام، بمعرّفات فريدة وأربعة اختيارات مختلفة", () => {
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(100);
    expect(new Set(QUIZ_QUESTIONS.map((q) => q.id)).size).toBe(QUIZ_QUESTIONS.length);
    expect(new Set(QUIZ_QUESTIONS.map((q) => q.category))).toEqual(new Set(["quran", "seerah", "fiqh"]));
    for (const q of QUIZ_QUESTIONS) {
      const options = [q.answer, ...q.wrong];
      expect(new Set(options).size, q.id).toBe(4);
      expect(q.question + options.join("")).not.toMatch(/[A-Za-z]/);
      expect(q.source, q.id).toBeTruthy();
    }
  });

  it("أسئلة القرآن تطابق بيانات المصحف", () => {
    for (const q of QUIZ_QUESTIONS.filter((x) => x.category === "quran")) {
      const meta = q.quran!;
      if (meta.type === "next") expect(q.answer, q.id).toBe(QURAN_SURAHS[meta.surah!].name);
      if (meta.type === "count") expect(arDigits(q.answer), q.id).toBe(String(QURAN_SURAHS[meta.surah! - 1].verseCount));
      if (meta.type === "verse") {
        const verse = getQuranVerse(meta.surah!, meta.ayah!)!;
        expect(q.question).toContain(verse.text);
        expect(q.answer).toBe(QURAN_SURAHS[meta.surah! - 1].name);
        // الآية لا تتكرر بنصها الكامل في سورة أخرى، فيكون الجواب واحدًا.
        const key = letters(verse.text);
        for (const s of QURAN_SURAHS) {
          if (s.id === meta.surah) continue;
          for (let a = 1; a <= s.verseCount; a++) expect(letters(getQuranVerse(s.id, a)!.text) === key, `${q.id} تتكرر في ${s.name}`).toBe(false);
        }
      }
    }
  });

  it("جواب السيرة مقتطف حرفي من دروس السيرة", () => {
    const list = QUIZ_QUESTIONS.filter((x) => x.category === "seerah");
    expect(list.length).toBeGreaterThanOrEqual(25);
    for (const q of list) expect(SEERAH_TEXT.includes(letters(q.evidence!)), `${q.id}: المقتطف غير موجود`).toBe(true);
  });

  it("جواب الفقه والآداب مقتطف حرفي من حديث محفوظ، ورقم الحديث في المصدر", () => {
    const list = QUIZ_QUESTIONS.filter((x) => x.category === "fiqh");
    expect(list.length).toBeGreaterThanOrEqual(25);
    for (const q of list) {
      const fact = FACTS[q.factId!];
      expect(fact, q.id).toBeDefined();
      expect(letters(fact.fullText).includes(letters(q.evidence!)), `${q.id}: المقتطف غير موجود في الحديث`).toBe(true);
      expect(arDigits(q.source), q.id).toMatch(/حديث \d+/);
    }
  });
});

describe("اختبار العائلة: الجلسة والنقاط", () => {
  it("الجلسة ثابتة بالبذرة، والجواب الصحيح بين الخيارات، والفلتر يعمل", () => {
    const a = buildSession("all", 10, 7);
    const b = buildSession("all", 10, 7);
    expect(a.map((x) => x.question.id)).toEqual(b.map((x) => x.question.id));
    for (const item of a) expect(item.options[item.correctIndex]).toBe(item.question.answer);
    expect(buildSession("seerah", 5, 1).every((x) => x.question.category === "seerah")).toBe(true);
  });
  it("المستويات والنقاط واللاعبون", () => {
    expect(levelFor(0).index).toBe(0);
    expect(levelFor(100).index).toBe(1);
    expect(levelFor(99999).next).toBeNull();
    expect(playerForQuestion(5, 3)).toBe(2);
    let scores = [0, 0];
    scores = scoreAnswer(scores, 1, true);
    scores = scoreAnswer(scores, 0, false);
    expect(scores).toEqual([0, POINTS_PER_CORRECT]);
    expect(winners([10, 10, 0])).toEqual([0, 1]);
  });
});
