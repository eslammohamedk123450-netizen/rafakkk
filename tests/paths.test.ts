import { describe, expect, it } from "vitest";
import { LEARNING_PATHS, PATH_LENGTHS, PATH_THEMES } from "../lib/paths/data";
import { lessonTitle } from "../lib/paths/titles";
import { currentDay, doneCount, isComplete, resetPath, sanitizePaths, startPath, toggleDay, DEFAULT_PATHS_STATE } from "../lib/paths/progress";
import { uiAr } from "../lib/i18n/ui-ar";

describe("المسارات التعليمية", () => {
  it("اثنا عشر مسارًا: أربعة موضوعات بطول ٧ و١٤ و٣٠", () => {
    expect(LEARNING_PATHS.length).toBe(PATH_THEMES.length * PATH_LENGTHS.length);
    for (const p of LEARNING_PATHS) expect(p.steps.length, p.id).toBe(p.days);
  });
  it("كل يوم يشير إلى درس موجود فعلًا، بلا تكرار داخل المسار", () => {
    for (const p of LEARNING_PATHS) {
      const seen = new Set<string>();
      for (const step of p.steps) {
        expect(lessonTitle(step), p.id + " " + step.route + ":" + step.topic).toBeTruthy();
        expect(step.en.trim().length, step.topic).toBeGreaterThan(3);
        const key = step.route + ":" + step.topic;
        expect(seen.has(key), p.id + " duplicate " + key).toBe(false);
        seen.add(key);
      }
    }
  });
  it("مفاتيح الواجهة العربية موجودة لكل موضوع وطول", () => {
    for (const th of PATH_THEMES) {
      expect((uiAr as Record<string, string>)[th.titleKey]).toBeTruthy();
      expect((uiAr as Record<string, string>)[th.hintKey]).toBeTruthy();
    }
    for (const n of PATH_LENGTHS) expect((uiAr as Record<string, string>)["paths.len." + n]).toBeTruthy();
  });
  it("التقدم: بدء وإنجاز وإلغاء وإكمال وإعادة", () => {
    let s = startPath(DEFAULT_PATHS_STATE, "x-7", "2026-12-02");
    expect(currentDay(s, "x-7", 7)).toBe(1);
    s = toggleDay(s, "x-7", 1, 7);
    s = toggleDay(s, "x-7", 2, 7);
    expect(doneCount(s, "x-7")).toBe(2);
    expect(currentDay(s, "x-7", 7)).toBe(3);
    s = toggleDay(s, "x-7", 2, 7);
    expect(currentDay(s, "x-7", 7)).toBe(2);
    for (let d = 1; d <= 7; d += 1) if (!s.active["x-7"].done.includes(d)) s = toggleDay(s, "x-7", d, 7);
    expect(isComplete(s, "x-7", 7)).toBe(true);
    expect(currentDay(s, "x-7", 7)).toBeNull();
    expect(toggleDay(s, "x-7", 9, 7)).toBe(s);
    expect(resetPath(s, "x-7").active).toEqual({});
  });
  it("القراءة المحفوظة تتجاهل المسارات المجهولة والأيام الفاسدة", () => {
    const out = sanitizePaths({ active: { "x-7": { startedAt: "d", done: [3, 3, 99, 0, "a", 1] }, old: { startedAt: "d", done: [1] } } }, { "x-7": 7 });
    expect(out.active).toEqual({ "x-7": { startedAt: "d", done: [1, 3] } });
    expect(sanitizePaths(undefined, {}).active).toEqual({});
  });
});
