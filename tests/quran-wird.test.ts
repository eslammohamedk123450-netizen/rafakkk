import { describe, expect, it } from "vitest";
import { QURAN_PAGE_COUNT } from "../lib/quran";
import { WIRD_EVIDENCE, suggestWird } from "../lib/quran/wird";
import { EN as WIRD_EVIDENCE_EN } from "../lib/content/en/quran-wird";

describe("الورد القرآني اليومي المخصص", () => {
  it("يكمل من الصفحة التالية لآخر توقف بطول الهدف اليومي", () => {
    const w = suggestWird({ lastPage: 40, dailyTarget: 5, pagesReadToday: [] });
    expect(w.startPage).toBe(41);
    expect(w.endPage).toBe(45);
    expect(w.remainingPages).toBe(5);
    expect(w.done).toBe(false);
  });

  it("ينقص الورد بما قُرئ اليوم ويتجاوز الصفحات المقروءة", () => {
    const w = suggestWird({ lastPage: 40, dailyTarget: 5, pagesReadToday: [41, 42] });
    expect(w.startPage).toBe(43);
    expect(w.endPage).toBe(45);
    expect(w.remainingPages).toBe(3);
  });

  it("بدون توقف سابق يبدأ من أول المصحف", () => {
    const w = suggestWird({ lastPage: null, dailyTarget: 3, pagesReadToday: [] });
    expect(w.startPage).toBe(1);
    expect(w.endPage).toBe(3);
  });

  it("عند بلوغ آخر المصحف يعود لأوله (ختمة جديدة)", () => {
    const w = suggestWird({ lastPage: QURAN_PAGE_COUNT, dailyTarget: 2, pagesReadToday: [] });
    expect(w.startPage).toBe(1);
    expect(w.endPage).toBe(2);
  });

  it("لا يتجاوز آخر المصحف", () => {
    const w = suggestWird({ lastPage: QURAN_PAGE_COUNT - 1, dailyTarget: 10, pagesReadToday: [] });
    expect(w.endPage).toBe(QURAN_PAGE_COUNT);
  });

  it("اكتمال الهدف اليومي", () => {
    const w = suggestWird({ lastPage: 40, dailyTarget: 2, pagesReadToday: [41, 42] });
    expect(w.done).toBe(true);
    expect(w.remainingPages).toBe(0);
  });

  it("الهدف غير الصالح يصبح صفحة واحدة", () => {
    const w = suggestWird({ lastPage: 10, dailyTarget: 0, pagesReadToday: [] });
    expect(w.endPage - w.startPage + 1).toBe(1);
  });

  it("الدليل له ترجمة إنجليزية كاملة", () => {
    expect(WIRD_EVIDENCE.length).toBeGreaterThanOrEqual(1);
    for (const ev of WIRD_EVIDENCE) {
      expect(WIRD_EVIDENCE_EN[ev.id]?.text, ev.id).toBeTruthy();
      expect(WIRD_EVIDENCE_EN[ev.id]?.reference, ev.id).toBeTruthy();
    }
  });
});
