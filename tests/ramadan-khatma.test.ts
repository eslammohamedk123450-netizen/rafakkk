import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { QURAN_TOTAL_PAGES } from "../lib/quran/khatma";
import { RAMADAN_PLAN_MAX_DAYS, buildRamadanPlan, juzOfPage } from "../lib/quran/ramadan-plan";

describe("خطة ختم رمضان", () => {
  it("يوزع ٦٠٤ صفحات على ٣٠ يومًا بلا صفحة ضائعة أو مكررة", () => {
    const plan = buildRamadanPlan(30, 0);
    expect(plan).not.toBeNull();
    expect(plan!.alreadyDone).toBe(false);
    expect(plan!.basePerDay).toBe(20);
    expect(plan!.extraDays).toBe(4);
    expect(plan!.schedule.length).toBe(30);
    expect(plan!.schedule.reduce((sum, d) => sum + d.pages, 0)).toBe(QURAN_TOTAL_PAGES);
    expect(plan!.schedule[0]).toMatchObject({ day: 1, fromPage: 1, toPage: 21, pages: 21 });
    expect(plan!.schedule[29]).toMatchObject({ day: 30, toPage: 604, pages: 20 });
    for (let i = 1; i < plan!.schedule.length; i += 1) {
      expect(plan!.schedule[i].fromPage).toBe(plan!.schedule[i - 1].toPage + 1);
    }
  });

  it("يوزع على ٢٩ يومًا بكسور موزعة على أول الأيام", () => {
    const plan = buildRamadanPlan(29, 0)!;
    expect(plan.basePerDay).toBe(20);
    expect(plan.extraDays).toBe(24);
    expect(plan.schedule.reduce((sum, d) => sum + d.pages, 0)).toBe(QURAN_TOTAL_PAGES);
    expect(plan.schedule[28].toPage).toBe(604);
  });

  it("يستأنف من بعد الصفحات المقروءة", () => {
    const plan = buildRamadanPlan(30, 100)!;
    expect(plan.startPage).toBe(101);
    expect(plan.totalPages).toBe(504);
    expect(plan.schedule[0].fromPage).toBe(101);
    expect(plan.schedule[plan.schedule.length - 1].toPage).toBe(604);
  });

  it("يخبر بإتمام المصحف عند ٦٠٤", () => {
    const plan = buildRamadanPlan(30, QURAN_TOTAL_PAGES)!;
    expect(plan.alreadyDone).toBe(true);
    expect(plan.schedule.length).toBe(0);
  });

  it("يرفض المدخلات الفاسدة", () => {
    expect(buildRamadanPlan(0, 0)).toBeNull();
    expect(buildRamadanPlan(2.5, 0)).toBeNull();
    expect(buildRamadanPlan(RAMADAN_PLAN_MAX_DAYS + 1, 0)).toBeNull();
    expect(buildRamadanPlan(30, -1)).toBeNull();
    expect(buildRamadanPlan(30, QURAN_TOTAL_PAGES + 1)).toBeNull();
  });

  it("يعرف جزء كل صفحة", () => {
    expect(juzOfPage(1)).toBe(1);
    expect(juzOfPage(20)).toBe(1);
    expect(juzOfPage(21)).toBe(2);
    expect(juzOfPage(604)).toBe(30);
  });

  it("مسجل في صفحة المزيد", () => {
    const explore = readFileSync("app/(tabs)/explore.tsx", "utf8");
    expect(explore).toContain("/ramadan-khatma");
  });
});
