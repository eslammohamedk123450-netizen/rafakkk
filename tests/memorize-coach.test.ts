import { describe, expect, it } from "vitest";
import { ayahsOfUnit, maskWords } from "../lib/memorize/coach";
import { quranCandidate, surahVerses } from "../lib/memorize/content";
import {
  SPACED_REVIEW_STEPS, addDays, advanceSpacedReview, createPlan, dueCountOn, dueToday, isComplete, isSpacedReviewDue, markDone,
  spacedReviewUnit, startSpacedReview, unitsOf, type Plan,
} from "../lib/memorize/plan";

const T = "2026-12-02";
const quran = (surah: number, from: number, to: number, today = T): Plan => {
  const c = quranCandidate(surah, from, to)!;
  return createPlan({ kind: c.kind, ref: c.ref, title: c.title, total: c.total }, today);
};
const completePlan = (plan: Plan): Plan => {
  let next = plan;
  for (const u of unitsOf(plan)) next = markDone(next, u.index);
  return next;
};

describe("مدرب الحفظ: إخفاء الكلمات", () => {
  const text = "قل هو الله أحد الله الصمد";

  it("الإخفاء الكامل يُبقي أول كلمة فقط ويُخفي الباقي بلا فقدان لأي كلمة", () => {
    const masked = maskWords(text, "all");
    expect(masked.map((m) => m.word)).toEqual(text.split(" "));
    expect(masked[0].hidden).toBe(false);
    expect(masked.slice(1).every((m) => m.hidden)).toBe(true);
  });

  it("الإخفاء المتناوب يُخفي كل كلمة ثانية", () => {
    const masked = maskWords(text, "alternate");
    expect(masked.map((m) => m.hidden)).toEqual([false, true, false, true, false, true]);
  });

  it("النص الفارغ لا ينتج كلمات", () => {
    expect(maskWords("   ", "all")).toEqual([]);
  });
});

describe("مدرب الحفظ: آيات الوحدة", () => {
  it("تجمع آيات وحدة قرآنية بأرقامها الصحيحة ونصوصها من المصحف", () => {
    const plan = quran(112, 1, 4); // سورة الإخلاص كاملة
    const units = unitsOf(plan);
    const first = ayahsOfUnit(plan, units[0])!;
    expect(first.length).toBe(units[0].end - units[0].start + 1);
    expect(first[0].surah).toBe(112);
    expect(first[0].ayah).toBe(1);
    expect(first[0].text).toBe(surahVerses(112)[0].text);
  });

  it("ترجع null لغير خطط القرآن", () => {
    const plan = createPlan({ kind: "hadith", ref: "x", title: "t", total: 10 }, T);
    expect(ayahsOfUnit(plan, unitsOf(plan)[0])).toBeNull();
  });
});

describe("المراجعة المتباعدة", () => {
  it("تبدأ بعد يوم من الإتمام ثم تتباعد: ١، ٣، ٧، ١٤، ٣٠", () => {
    expect(SPACED_REVIEW_STEPS).toEqual([1, 3, 7, 14, 30]);
    const spaced = startSpacedReview(T);
    expect(spaced).toEqual({ step: 0, nextDate: addDays(T, 1), doneDates: [] });
  });

  it("تستحق في تاريخها وتظهر في واجب اليوم كوحدة المراجعة الكاملة", () => {
    let plan = completePlan(quran(112, 1, 2));
    expect(isComplete(plan)).toBe(true);
    expect(dueToday([plan], T)).toEqual([]); // بلا مراجعة متباعدة بعد
    plan = { ...plan, spaced: startSpacedReview(T) };
    expect(isSpacedReviewDue(plan, T)).toBe(false);
    expect(dueToday([plan], T)).toEqual([]);
    expect(isSpacedReviewDue(plan, addDays(T, 1))).toBe(true);
    const due = dueToday([plan], addDays(T, 1));
    expect(due).toHaveLength(1);
    expect(due[0].unit).toEqual(spacedReviewUnit(plan));
    expect(due[0].unit.kind).toBe("review");
  });

  it("الإتمام ينقل إلى الفترة التالية من تاريخ المراجعة الفعلي، وبعد الأخيرة تُختم الدورة", () => {
    let plan: Plan = { ...completePlan(quran(112, 1, 2)), spaced: startSpacedReview(T) };
    const first = addDays(T, 1);
    plan = advanceSpacedReview(plan, first);
    expect(plan.spaced).toEqual({ step: 1, nextDate: addDays(first, 3), doneDates: [first] });
    for (const step of [3, 7, 14] as const) {
      const date = plan.spaced!.nextDate;
      plan = advanceSpacedReview(plan, date);
      expect(plan.spaced?.step).toBe(SPACED_REVIEW_STEPS.indexOf(step) + 1);
    }
    const lastDate = plan.spaced!.nextDate;
    plan = advanceSpacedReview(plan, lastDate);
    expect(plan.spaced).toBeNull();
    expect(plan.spacedFinished).toBe(true);
    expect(dueToday([plan], addDays(lastDate, 100))).toEqual([]);
  });

  it("تُحسب في إشعارات يوم استحقاقها فقط", () => {
    const plan: Plan = { ...completePlan(quran(112, 1, 2)), spaced: startSpacedReview(T) };
    expect(dueCountOn([plan], addDays(T, 1), T)).toBe(1);
    expect(dueCountOn([plan], addDays(T, 2), T)).toBe(0);
  });

  it("الخطة القديمة بلا حقول المراجعة تعمل كما كانت", () => {
    const plan = completePlan(quran(112, 1, 2));
    expect(plan.spaced).toBeUndefined();
    expect(isSpacedReviewDue(plan, T)).toBe(false);
    expect(advanceSpacedReview(plan, T)).toBe(plan);
  });
});
