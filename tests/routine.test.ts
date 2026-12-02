import { describe, expect, it } from "vitest";
import {
  DEFAULT_ROUTINE_STATE, ROUTINE_ITEMS, addDays, completeStreakEndingAt, doneCount, doneOn, isComplete, isDone,
  lastNDays, sanitizeRoutine, toggleItem,
} from "../lib/routine/plan";
import { ROUTINE_EVIDENCE } from "../lib/routine/lesson";
import { EN as ROUTINE_EVIDENCE_EN } from "../lib/content/en/routine-lesson";
import { uiAr } from "../lib/i18n/ui-ar";
import { uiEn } from "../lib/i18n/ui-en";

describe("روتين المسلم اليومي", () => {
  it("عشر عادات بمعرّفات فريدة", () => {
    expect(ROUTINE_ITEMS).toHaveLength(10);
    expect(new Set(ROUTINE_ITEMS).size).toBe(10);
  });

  it("التعليم على عادة يضيفها ويزيلها", () => {
    let s = DEFAULT_ROUTINE_STATE;
    s = toggleItem(s, "2026-12-02", "prayers");
    s = toggleItem(s, "2026-12-02", "quranWird");
    expect(doneOn(s, "2026-12-02")).toEqual(["prayers", "quranWird"]);
    expect(isDone(s, "2026-12-02", "prayers")).toBe(true);
    expect(doneCount(s, "2026-12-02")).toBe(2);
    s = toggleItem(s, "2026-12-02", "prayers");
    expect(doneOn(s, "2026-12-02")).toEqual(["quranWird"]);
    s = toggleItem(s, "2026-12-02", "quranWird");
    expect(s.days["2026-12-02"]).toBeUndefined();
  });

  it("اليوم المكتمل يتطلب العادات العشر كلها", () => {
    let s = DEFAULT_ROUTINE_STATE;
    for (const id of ROUTINE_ITEMS) s = toggleItem(s, "2026-12-02", id);
    expect(isComplete(s, "2026-12-02")).toBe(true);
    s = toggleItem(s, "2026-12-02", "sadaqa");
    expect(isComplete(s, "2026-12-02")).toBe(false);
  });

  it("الأيام المكتملة المتتالية", () => {
    let s = DEFAULT_ROUTINE_STATE;
    for (const key of ["2026-11-30", "2026-12-01", "2026-12-02"]) {
      for (const id of ROUTINE_ITEMS) s = toggleItem(s, key, id);
    }
    expect(completeStreakEndingAt(s, "2026-12-02")).toBe(3);
    expect(completeStreakEndingAt(s, "2026-12-03")).toBe(0);
    s = toggleItem(s, "2026-12-01", "prayers");
    expect(completeStreakEndingAt(s, "2026-12-02")).toBe(1);
  });

  it("lastNDays ترتجع آخر n أيام منتهية باليوم نفسه", () => {
    expect(lastNDays("2026-12-02", 7)).toEqual([
      "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02",
    ]);
    expect(addDays("2026-01-01", -1)).toBe("2025-12-31");
  });

  it("sanitizeRoutine ينظف البيانات الفاسدة", () => {
    expect(sanitizeRoutine(null)).toEqual(DEFAULT_ROUTINE_STATE);
    expect(sanitizeRoutine({ days: [] })).toEqual(DEFAULT_ROUTINE_STATE);
    expect(
      sanitizeRoutine({
        days: {
          "2026-12-02": ["prayers", "prayers", "unknown-id", 7, "salawat"],
          "not-a-date": ["prayers"],
          "2026-12-03": [],
        },
      }),
    ).toEqual({ days: { "2026-12-02": ["prayers", "salawat"] } });
  });

  it("لكل عادة نص عربي وإنجليزي في ملفات الواجهة", () => {
    for (const id of ROUTINE_ITEMS) {
      const labelKey = `routine.item.${id}.label` as keyof typeof uiAr;
      const hintKey = `routine.item.${id}.hint` as keyof typeof uiAr;
      expect(uiAr[labelKey], labelKey).toBeTruthy();
      expect(uiAr[hintKey], hintKey).toBeTruthy();
      expect(uiEn[labelKey], labelKey).toBeTruthy();
      expect(uiEn[hintKey], hintKey).toBeTruthy();
    }
  });

  it("لكل دليل ترجمة إنجليزية كاملة", () => {
    expect(ROUTINE_EVIDENCE.length).toBeGreaterThanOrEqual(5);
    for (const ev of ROUTINE_EVIDENCE) {
      const en = ROUTINE_EVIDENCE_EN[ev.id];
      expect(en?.text, ev.id).toBeTruthy();
      expect(en?.reference, ev.id).toBeTruthy();
      expect(ev.text).toBeTruthy();
      expect(ev.reference).toBeTruthy();
    }
  });
});
