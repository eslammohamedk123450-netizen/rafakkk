import { describe, expect, it } from "vitest";
import { SLEEP_TIMER_OPTIONS, remainingMinutes, sleepDeadline } from "../lib/sleep-timer";
import { uiAr } from "../lib/i18n/ui-ar";
import { uiEn } from "../lib/i18n/ui-en";

describe("مؤقت نوم القرآن الصوتي", () => {
  it("خيارات المؤقت مرتبة تصاعديًا", () => {
    expect(SLEEP_TIMER_OPTIONS.length).toBeGreaterThanOrEqual(3);
    const sorted = [...SLEEP_TIMER_OPTIONS].sort((a, b) => a - b);
    expect([...SLEEP_TIMER_OPTIONS]).toEqual(sorted);
  });

  it("sleepDeadline يضيف الدقائق بالمللي ثانية", () => {
    expect(sleepDeadline(1_000_000, 15)).toBe(1_000_000 + 15 * 60_000);
  });

  it("remainingMinutes يقرب للأعلى ولا ينزل عن صفر", () => {
    const at = sleepDeadline(0, 15);
    expect(remainingMinutes(at, 0)).toBe(15);
    expect(remainingMinutes(at, 14 * 60_000 + 1)).toBe(1);
    expect(remainingMinutes(at, 15 * 60_000)).toBe(0);
    expect(remainingMinutes(at, 20 * 60_000)).toBe(0);
  });

  it("مفاتيح المؤقت موجودة بالعربية والإنجليزية", () => {
    for (const key of ["sleep.title", "sleep.off", "sleep.minutes", "sleep.remaining", "sleep.fired"] as const) {
      expect(uiAr[key], key).toBeTruthy();
      expect(uiEn[key], key).toBeTruthy();
    }
  });
});
