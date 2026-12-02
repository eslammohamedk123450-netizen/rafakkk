import { describe, expect, it } from "vitest";
import { dailyGoalResumePage, khatmaResumePage, sessionResumePage } from "../lib/quran/reading-position";

const portion = { day: 3, fromPage: 41, toPage: 60, pages: 20, startJuz: 3, endJuz: 3 };

describe("مواضع المتابعة في المصحف", () => {
  it("الختمة تفتح بعد أبعد صفحة مقروءة منذ بدايتها", () => {
    expect(khatmaResumePage({ "2026-12-01": [1, 2, 405], "2026-12-02": [406] }, "2026-11-30", 10)).toBe(407);
  });
  it("الختمة تتجاهل ما قبل تاريخ البدء وترجع لآخر صفحة عند عدم وجود قراءة", () => {
    expect(khatmaResumePage({ "2026-11-01": [500] }, "2026-12-01", 77)).toBe(77);
  });
  it("الختمة المكتملة تعود إلى الصفحة الأولى", () => {
    expect(khatmaResumePage({ a: [604] }, undefined, 5)).toBe(1);
  });
  it("الهدف اليومي يبدأ من أول صفحة غير مقروءة من ورد اليوم", () => {
    expect(dailyGoalResumePage(portion, [41, 42, 43], 100)).toBe(44);
    expect(dailyGoalResumePage(portion, [], 100)).toBe(41);
  });
  it("الهدف اليومي بلا ورد أو بعد إتمامه يفتح آخر صفحة", () => {
    expect(dailyGoalResumePage(null, [], 12)).toBe(12);
    expect(dailyGoalResumePage(portion, Array.from({ length: 20 }, (_, i) => 41 + i), 60)).toBe(60);
  });
  it("الجلسة تفتح آخر صفحة مع حدود صحيحة", () => {
    expect(sessionResumePage(0)).toBe(1);
    expect(sessionResumePage(900)).toBe(604);
    expect(sessionResumePage(33)).toBe(33);
  });
});
