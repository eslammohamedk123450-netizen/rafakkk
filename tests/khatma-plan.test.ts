import { describe, expect, it } from "vitest";
import { QURAN_TOTAL_PAGES } from "../lib/quran/khatma";
import {
  KHATMA_DAY_CHOICES,
  createKhatmaPlan,
  dateKeyDiff,
  expectedReadByDate,
  isValidDateKey,
  khatmaSchedule,
  khatmaStatus,
  pagesReadSince,
  portionForDate,
  portionFullyRead,
  portionReadOn,
} from "../lib/quran/khatma-plan";

const T = "2026-12-02";

describe("خطة الختم: الإنشاء والتحقق", () => {
  it("تقبل ٣٠ و٦٠ و٩٠ يومًا وترفض المدد خارج الحدود والتواريخ الفاسدة", () => {
    for (const days of KHATMA_DAY_CHOICES) {
      expect(createKhatmaPlan({ days, startDate: T })?.days).toBe(days);
    }
    expect(createKhatmaPlan({ days: 3, startDate: T })).toBeNull();
    expect(createKhatmaPlan({ days: 400, startDate: T })).toBeNull();
    expect(createKhatmaPlan({ days: 30, startDate: "2026-13-01" })).toBeNull();
    expect(createKhatmaPlan({ days: 30, startDate: "٢٠٢٦-١٢-٠٢" })).toBeNull();
  });

  it("التاريخ الصحيح يمر والفاسد يُرفض", () => {
    expect(isValidDateKey("2026-02-28")).toBe(true);
    expect(isValidDateKey("2026-02-30")).toBe(false);
    expect(isValidDateKey("2026-12-2")).toBe(false);
    expect(dateKeyDiff("2026-12-02", "2026-12-09")).toBe(7);
  });
});

describe("خطة الختم: توزيع الصفحات", () => {
  it("الجدول يغطي المصحف كله متصلًا بلا ثغرة ولا تكرار لأي مدة", () => {
    for (const days of KHATMA_DAY_CHOICES) {
      const schedule = khatmaSchedule(days);
      expect(schedule).toHaveLength(days);
      expect(schedule[0].fromPage).toBe(1);
      expect(schedule[schedule.length - 1].toPage).toBe(QURAN_TOTAL_PAGES);
      let cursor = 1;
      let total = 0;
      for (const portion of schedule) {
        expect(portion.fromPage).toBe(cursor);
        expect(portion.pages).toBe(portion.toPage - portion.fromPage + 1);
        expect(portion.startJuz).toBeLessThanOrEqual(portion.endJuz);
        total += portion.pages;
        cursor = portion.toPage + 1;
      }
      expect(total).toBe(QURAN_TOTAL_PAGES);
    }
  });

  it("خطة الثلاثين يومًا: عشرون صفحة في اليوم وصفحة زائدة في أول أربعة أيام حتى لا تضيع الكسور", () => {
    const schedule = khatmaSchedule(30);
    expect(schedule[0].pages).toBe(21);
    expect(schedule[3].pages).toBe(21);
    expect(schedule[4].pages).toBe(20);
    expect(schedule[29].pages).toBe(20);
  });

  it("ورد يوم معين يطابق الجدول داخل المدة ويختفي خارجها", () => {
    const plan = createKhatmaPlan({ days: 30, startDate: T })!;
    const first = portionForDate(plan, T);
    expect(first?.day).toBe(1);
    expect(first?.fromPage).toBe(1);
    expect(portionForDate(plan, "2026-12-03")?.fromPage).toBe(first!.toPage + 1);
    expect(portionForDate(plan, "2026-12-31")?.day).toBe(30);
    expect(portionForDate(plan, "2027-01-01")).toBeNull();
    expect(portionForDate(plan, "2026-12-01")).toBeNull();
  });
});

describe("خطة الختم: المتابعة من المصحف", () => {
  const plan = createKhatmaPlan({ days: 30, startDate: T })!;

  it("يحسب الصفحات الفريدة منذ بدء الخطة فقط ويهمل ما قبلها وما خارج المصحف", () => {
    const pages = pagesReadSince({ "2026-12-01": [1, 2], [T]: [1, 2, 2, 3, 700, 0], "2026-12-03": [4] }, T);
    expect([...pages].sort((a, b) => a - b)).toEqual([1, 2, 3, 4]);
  });

  it("يحسب ما قُرئ من ورد اليوم في اليوم نفسه", () => {
    const portion = portionForDate(plan, T)!; // صفحات ١..٢١
    expect(portionReadOn(portion, T, { [T]: [1, 5, 21, 22, 100] })).toBe(3);
    expect(portionReadOn(portion, "2026-12-03", { [T]: [1, 5] })).toBe(0);
  });

  it("الحالة: التقدم والباقي والمفترض والفرق", () => {
    const read = { [T]: Array.from({ length: 21 }, (_, i) => i + 1) };
    const status = khatmaStatus(plan, T, read);
    expect(status.read).toBe(21);
    expect(status.remaining).toBe(QURAN_TOTAL_PAGES - 21);
    expect(status.percent).toBe(Math.round((21 / QURAN_TOTAL_PAGES) * 100));
    expect(status.completed).toBe(false);
    expect(status.dayIndex).toBe(1);
    expect(status.portionDoneToday).toBe(true);
    expect(status.delta).toBe(0); // أنجز ورد اليوم الأول كاملًا
    expect(status.pagesPerDayNeeded).toBe(Math.ceil((QURAN_TOTAL_PAGES - 21) / 30));
  });

  it("المتأخر يظهر فرقًا سالبًا والمتقدم موجبًا", () => {
    expect(khatmaStatus(plan, "2026-12-05", {}).delta).toBeLessThan(0);
    const aheadRead = { [T]: Array.from({ length: 45 }, (_, i) => i + 1) };
    expect(khatmaStatus(plan, T, aheadRead).delta).toBeGreaterThan(0);
    expect(expectedReadByDate(plan, "2026-12-03")).toBe(21 + 21);
  });

  it("الإتمام بعد قراءة المصحف كله، والتأخر بعد نهاية المدة", () => {
    const all = { [T]: Array.from({ length: QURAN_TOTAL_PAGES }, (_, i) => i + 1) };
    expect(khatmaStatus(plan, T, all).completed).toBe(true);
    const late = khatmaStatus(plan, "2027-02-01", {});
    expect(late.overdue).toBe(true);
    expect(late.portion).toBeNull();
  });

  it("portionFullyRead يتحقق من تغطية كل صفحات الورد", () => {
    const portion = portionForDate(plan, T)!;
    expect(portionFullyRead(portion, { [T]: [1, 2, 3] }, T)).toBe(false);
    const full = { [T]: Array.from({ length: 21 }, (_, i) => i + 1) };
    expect(portionFullyRead(portion, full, T)).toBe(true);
    expect(portionFullyRead(portion, { "2026-11-01": Array.from({ length: 21 }, (_, i) => i + 1) }, T)).toBe(false);
  });
});
