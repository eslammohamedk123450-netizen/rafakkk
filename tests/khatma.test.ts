import { describe, expect, it } from "vitest";
import { countKhatmaPages, summarizeKhatma } from "../lib/quran/khatma";

describe("Khatma tracking", () => {
  it("counts unique pages across days and ignores invalid pages", () => {
    expect(countKhatmaPages({ "2026-12-01": [1, 2, 2], "2026-12-02": [2, 3, 0, 700] })).toBe(3);
  });
  it("respects the khatma start date", () => {
    expect(countKhatmaPages({ "2026-11-01": [1, 2], "2026-12-02": [3] }, "2026-12-01")).toBe(1);
  });
  it("estimates days at the daily goal and pages needed per day", () => {
    const s = summarizeKhatma({ pagesReadByDate: { a: [1, 2, 3, 4] }, mode: "pages", target: 10, daysLeftToEndDate: 30 });
    expect(s.pagesRemaining).toBe(600);
    expect(s.daysToFinish).toBe(60);
    expect(s.pagesPerDayNeeded).toBe(20);
    expect(s.completed).toBe(false);
  });
  it("uses 20 pages per juz and flags completion", () => {
    expect(summarizeKhatma({ pagesReadByDate: {}, mode: "juz", target: 1 }).daysToFinish).toBe(31);
    const all = Array.from({ length: 604 }, (_, i) => i + 1);
    const done = summarizeKhatma({ pagesReadByDate: { a: all }, mode: "minutes", target: 10 });
    expect(done.completed).toBe(true);
    expect(done.percent).toBe(100);
    expect(done.daysToFinish).toBeNull();
  });
});
