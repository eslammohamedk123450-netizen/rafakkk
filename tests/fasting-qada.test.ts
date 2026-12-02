import { describe, expect, it } from "vitest";
import { DEFAULT_FASTING_STATE, countGregorianYear, countHijriYear, reminderPlan, sanitizeFasting, shawwalCount, suggestionsOn, toggleFast, upcomingFasts, weekdayOf } from "../lib/fasting/plan";
import { FAST_LESSON_REFS, QADA_LESSON_REF, lessonAnswer, lessonSummary, lessonTitleOf } from "../lib/fasting/lessons";
import { DEFAULT_QADA_STATE, daysToFinish, decrement, expectedFinish, sanitizeQada, setCounts, setPace, totalDone, totalRemaining, undo } from "../lib/qada/plan";
import { getHijriMonth, hijriToGregorian } from "../lib/hijri/umalqura";
import { uiAr } from "../lib/i18n/ui-ar";
import { uiEn } from "../lib/i18n/ui-en";

describe("متتبع الصيام", () => {
  it("الاثنين والخميس من أيام الأسبوع", () => {
    expect(weekdayOf("2026-12-02")).toBe(3); // الأربعاء
    expect(suggestionsOn("2026-12-03")).toContain("monThu"); // الخميس
    expect(suggestionsOn("2026-12-07")).toContain("monThu"); // الاثنين
    expect(suggestionsOn("2026-12-02")).not.toContain("monThu");
  });
  it("الأيام البيض وعرفة وعاشوراء وست شوال تُقرأ من التقويم الهجري", () => {
    const g = (y: number, m: number, d: number) => hijriToGregorian(y, m, d)!;
    expect(g(1448, 3, 13)).toBeTruthy();
    for (const d of [13, 14, 15]) expect(suggestionsOn(g(1448, 3, d))).toContain("white");
    expect(suggestionsOn(g(1448, 3, 12))).not.toContain("white");
    expect(suggestionsOn(g(1448, 3, 16))).not.toContain("white");
    expect(suggestionsOn(g(1447, 12, 9))).toContain("arafah");
    expect(suggestionsOn(g(1448, 1, 10))).toContain("ashura");
    expect(suggestionsOn(g(1447, 10, 2))).toContain("shawwal");
  });
  it("لا اقتراح في رمضان ولا في العيدين ولا في أيام التشريق", () => {
    const g = (y: number, m: number, d: number) => hijriToGregorian(y, m, d)!;
    for (const d of [13, 14, 15]) expect(suggestionsOn(g(1448, 9, d))).toEqual([]);
    expect(suggestionsOn(g(1447, 10, 1))).toEqual([]);
    for (const d of [10, 11, 12, 13]) expect(suggestionsOn(g(1447, 12, d))).toEqual([]);
  });
  it("الأنواع المعطّلة لا تظهر", () => {
    const off = { ...DEFAULT_FASTING_STATE.reminders.kinds, monThu: false };
    expect(suggestionsOn("2026-12-03", off)).not.toContain("monThu");
    expect(upcomingFasts("2026-12-02", 30).length).toBeGreaterThan(0);
  });
  it("العدّ لهذه السنة وبعد التعديل", () => {
    let s = DEFAULT_FASTING_STATE;
    const shawwalDay = hijriToDate(1447, 10, 2);
    const other = hijriToDate(1447, 3, 14);
    for (const d of [shawwalDay, other, "2026-12-03"]) s = toggleFast(s, d);
    expect(countHijriYear(s, 1447)).toBe(2 + (isIn1447("2026-12-03") ? 1 : 0));
    expect(shawwalCount(s, 1447)).toBe(1);
    expect(countGregorianYear(s, 2026)).toBe(s.days.filter((d) => d.startsWith("2026")).length);
    s = toggleFast(s, "2026-12-03");
    expect(s.days).not.toContain("2026-12-03");
    expect(toggleFast(s, "bad")).toBe(s);
  });
  it("خطة التذكير مساء اليوم السابق وتتخطى ما صامه", () => {
    let s = { ...DEFAULT_FASTING_STATE, reminders: { ...DEFAULT_FASTING_STATE.reminders, enabled: true } };
    const plan = reminderPlan(s, "2026-12-02", 7);
    const thu = plan.find((p) => p.fastDate === "2026-12-03");
    expect(thu?.remindOn).toBe("2026-12-02");
    s = toggleFast(s, "2026-12-03");
    expect(reminderPlan(s, "2026-12-02", 7).find((p) => p.fastDate === "2026-12-03")).toBeUndefined();
    expect(reminderPlan(DEFAULT_FASTING_STATE, "2026-12-02")).toEqual([]);
  });
  it("القراءة المحفوظة تنظَّف", () => {
    const out = sanitizeFasting({ days: ["2026-12-03", "x", "2026-12-03", 5], reminders: { enabled: true, time: "99:99", kinds: { white: false, monThu: "x" } } });
    expect(out.days).toEqual(["2026-12-03"]);
    expect(out.reminders.time).toBe("20:00");
    expect(out.reminders.kinds.white).toBe(false);
    expect(out.reminders.kinds.monThu).toBe(true);
    expect(sanitizeFasting(null)).toEqual(DEFAULT_FASTING_STATE);
  });
  it("كل درس مرجعي موجود في التطبيق وله ملخص", () => {
    for (const [k, ref] of Object.entries(FAST_LESSON_REFS)) {
      expect(lessonTitleOf(ref), k).toBeTruthy();
      expect(lessonSummary(ref).length, k).toBeGreaterThan(20);
    }
    expect(lessonAnswer(QADA_LESSON_REF).text.length).toBeGreaterThan(20);
    expect(lessonAnswer(QADA_LESSON_REF).reference).toContain("دار الإفتاء");
  });
});

function hijriToDate(y: number, m: number, d: number): string {
  return hijriToGregorian(y, m, d)!;
}
function isIn1447(key: string): boolean {
  const first = getHijriMonth(1447, 1)!.gregorianStart;
  const last = getHijriMonth(1447, 12)!;
  return key >= first && key <= hijriToGregorian(1447, 12, last.days)!;
}

describe("عداد قضاء الصلوات", () => {
  const start = setCounts(DEFAULT_QADA_STATE, { fajr: 10, dhuhr: 10, asr: 10, maghrib: 10, isha: 10 }, "2026-12-02");
  it("الإدخال والنقص والتراجع", () => {
    expect(totalRemaining(start)).toBe(50);
    let s = decrement(start, "fajr");
    expect(s.remaining.fajr).toBe(9);
    expect(totalDone(s)).toBe(1);
    s = undo(s, "fajr");
    expect(s.remaining.fajr).toBe(10);
    expect(undo(s, "fajr")).toBe(s);
    let z = setCounts(DEFAULT_QADA_STATE, { asr: 1 }, "2026-12-02");
    z = decrement(z, "asr");
    expect(decrement(z, "asr")).toBe(z);
    expect(totalRemaining(z)).toBe(0);
  });
  it("التاريخ المتوقع من المتبقي والوتيرة اليومية", () => {
    expect(daysToFinish(start)).toBe(10); // ٥٠ ÷ ٥
    expect(expectedFinish(start, "2026-12-02")).toBe("2026-12-11");
    const slow = setPace(start, 3);
    expect(daysToFinish(slow)).toBe(17); // ٥٠ ÷ ٣ بالتقريب إلى أعلى
    expect(expectedFinish(slow, "2026-12-02")).toBe("2026-12-18");
    expect(setPace(start, 4)).toBe(start);
    const none = setCounts(DEFAULT_QADA_STATE, {}, "2026-12-02");
    expect(expectedFinish(none, "2026-12-02")).toBeNull();
  });
  it("الأعداد تُقيَّد والقراءة المحفوظة تُنظَّف", () => {
    expect(setCounts(DEFAULT_QADA_STATE, { fajr: -5, dhuhr: 1e9, asr: 2.7 }, "d").initial).toEqual({ fajr: 0, dhuhr: 99999, asr: 2, maghrib: 0, isha: 0 });
    const out = sanitizeQada({ initial: { fajr: 5 }, remaining: { fajr: 9, dhuhr: 3 }, perDay: 7, startedAt: 1 });
    expect(out.remaining.fajr).toBe(5);
    expect(out.remaining.dhuhr).toBe(0);
    expect(out.perDay).toBe(5);
    expect(out.startedAt).toBe("");
  });
});

describe("نصوص الواجهة", () => {
  it("كل مفاتيح fasting وqada موجودة بالعربية والإنجليزية", () => {
    const keys = Object.keys(uiAr).filter((k) => k.startsWith("fasting.") || k.startsWith("qada."));
    expect(keys.length).toBeGreaterThan(40);
    for (const k of keys) expect((uiEn as Record<string, string>)[k], k).toBeTruthy();
    expect(uiAr["fasting.referral"]).toContain("دار الإفتاء المصرية");
    expect(uiAr["qada.referral"]).toContain("دار الإفتاء المصرية");
  });
});
