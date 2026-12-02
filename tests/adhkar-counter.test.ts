import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  CUSTOM_GOAL_MAX_TARGET,
  DAILY_ADHKAR_GOALS,
  countFor,
  doneGoalsCount,
  incrementCount,
  isGoalDone,
  makeCustomGoal,
  progressFor,
  remainingFor,
  resetCount,
} from "../lib/adhkar/counter";

describe("عدّاد الأذكار اليومي", () => {
  it("يعرض ستة أهداف يومية بمراجع صحيحة وأهداف موجبة", () => {
    expect(DAILY_ADHKAR_GOALS.length).toBe(6);
    for (const goal of DAILY_ADHKAR_GOALS) {
      expect(goal.target).toBeGreaterThan(0);
      expect(goal.phrase.trim().length).toBeGreaterThan(0);
      expect(goal.reference).toMatch(/البخاري|مسلم/);
    }
  });

  it("يبدأ من صفر ويزيد واحدًا في كل مرة دون تعديل السجل القديم", () => {
    const first = incrementCount({}, "subhanallah-wabihamdih-100");
    expect(countFor(first, "subhanallah-wabihamdih-100")).toBe(1);
    const second = incrementCount(first, "subhanallah-wabihamdih-100");
    expect(countFor(second, "subhanallah-wabihamdih-100")).toBe(2);
    expect(countFor(first, "subhanallah-wabihamdih-100")).toBe(1);
  });

  it("يحسب التقدم والباقي ويقف عند اكتمال الهدف", () => {
    let counts: Record<string, number> = {};
    for (let i = 0; i < 100; i += 1) counts = incrementCount(counts, "subhanallah-wabihamdih-100");
    const goal = DAILY_ADHKAR_GOALS[0];
    expect(isGoalDone(counts, goal)).toBe(true);
    expect(progressFor(counts, goal)).toBe(1);
    expect(remainingFor(counts, goal)).toBe(0);
    counts = incrementCount(counts, "subhanallah-wabihamdih-100");
    expect(progressFor(counts, goal)).toBe(1);
    expect(doneGoalsCount(counts, DAILY_ADHKAR_GOALS)).toBe(1);
  });

  it("يعيد عدّاد ذكر واحد إلى الصفر دون غيره", () => {
    let counts: Record<string, number> = {};
    counts = incrementCount(counts, "a");
    counts = incrementCount(counts, "b");
    counts = resetCount(counts, "a");
    expect(countFor(counts, "a")).toBe(0);
    expect(countFor(counts, "b")).toBe(1);
  });

  it("يتجاهل القيم الفاسدة في السجل", () => {
    expect(countFor({ x: Number.NaN, y: -3 }, "x")).toBe(0);
    expect(countFor({ x: Number.NaN, y: -3 }, "y")).toBe(0);
  });

  it("يصنع هدفًا مخصصًا صالحًا ويرفض الفاسد", () => {
    const goal = makeCustomGoal("1", " اللهم صل على محمد ", 50);
    expect(goal).not.toBeNull();
    expect(goal?.id).toBe("custom-1");
    expect(goal?.phrase).toBe("اللهم صل على محمد");
    expect(makeCustomGoal("2", "   ", 50)).toBeNull();
    expect(makeCustomGoal("3", "ذكر", 0)).toBeNull();
    expect(makeCustomGoal("4", "ذكر", 2.5)).toBeNull();
    expect(makeCustomGoal("5", "ذكر", CUSTOM_GOAL_MAX_TARGET + 1)).toBeNull();
    expect(makeCustomGoal("", "ذكر", 10)).toBeNull();
  });

  it("مسجل في صفحة المزيد", () => {
    const explore = readFileSync("app/(tabs)/explore.tsx", "utf8");
    expect(explore).toContain("/adhkar-counter");
  });
});
