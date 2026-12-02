import { describe, expect, it } from "vitest";
import {
  ADHKAR_REMINDER_MAX_TIMES, ADHKAR_REMINDER_PRESETS, DEFAULT_ADHKAR_REMINDERS, planAdhkarReminders, sanitizeAdhkarReminders, undoneGoalsCount,
} from "../lib/adhkar/reminders";
import { DAILY_ADHKAR_GOALS } from "../lib/adhkar/counter";
import { uiAr } from "../lib/i18n/ui-ar";
import { uiEn } from "../lib/i18n/ui-en";

const goals = [
  { id: "a", target: 100 },
  { id: "b", target: 33 },
];

describe("تذكيرات عدّاد الأذكار", () => {
  it("عدّ الأهداف غير المنجزة", () => {
    expect(undoneGoalsCount(goals, {})).toBe(2);
    expect(undoneGoalsCount(goals, { a: 100 })).toBe(1);
    expect(undoneGoalsCount(goals, { a: 100, b: 33 })).toBe(0);
    expect(undoneGoalsCount(goals, { a: 150 })).toBe(1); // الزيادة مستحبة وتُحسب إتمامًا
  });

  it("لا تذكير عند الإيقاف أو غياب المواعيد أو غياب الأهداف", () => {
    const base = { goals, countsToday: {}, todayKey: "2026-12-02", tomorrowKey: "2026-12-03" };
    expect(planAdhkarReminders({ ...base, prefs: { enabled: false, times: ["08:00"] } })).toEqual([]);
    expect(planAdhkarReminders({ ...base, prefs: { enabled: true, times: [] } })).toEqual([]);
    expect(planAdhkarReminders({ ...base, goals: [], prefs: { enabled: true, times: ["08:00"] } })).toEqual([]);
  });

  it("تذكير اليوم فقط عند بقاء أهداف، وتذكير الغد دائمًا", () => {
    const prefs = { enabled: true, times: ["08:00", "21:00"] };
    const pending = planAdhkarReminders({ prefs, goals, countsToday: {}, todayKey: "2026-12-02", tomorrowKey: "2026-12-03" });
    expect(pending).toEqual([
      { dateKey: "2026-12-02", time: "08:00", undone: 2 },
      { dateKey: "2026-12-03", time: "08:00", undone: 2 },
      { dateKey: "2026-12-02", time: "21:00", undone: 2 },
      { dateKey: "2026-12-03", time: "21:00", undone: 2 },
    ]);
    const done = planAdhkarReminders({ prefs, goals, countsToday: { a: 100, b: 40 }, todayKey: "2026-12-02", tomorrowKey: "2026-12-03" });
    expect(done).toEqual([
      { dateKey: "2026-12-03", time: "08:00", undone: 2 },
      { dateKey: "2026-12-03", time: "21:00", undone: 2 },
    ]);
  });

  it("sanitize ينظف التفضيلات", () => {
    expect(sanitizeAdhkarReminders(null)).toEqual(DEFAULT_ADHKAR_REMINDERS);
    expect(sanitizeAdhkarReminders({ enabled: true, times: ["25:00", "xx", "08:00", "08:00"] })).toEqual({ enabled: true, times: ["08:00"] });
    expect(sanitizeAdhkarReminders({ enabled: true, times: ["25:00"] })).toEqual({ enabled: false, times: DEFAULT_ADHKAR_REMINDERS.times });
    expect(sanitizeAdhkarReminders({ enabled: true, times: ["08:00", "13:00", "18:00", "21:00"] }).times).toHaveLength(ADHKAR_REMINDER_MAX_TIMES);
  });

  it("الأهداف اليومية المدمجة صالحة للتخطيط", () => {
    expect(DAILY_ADHKAR_GOALS.length).toBeGreaterThanOrEqual(3);
    const prefs = { enabled: true, times: ["08:00"] };
    const plan = planAdhkarReminders({ prefs, goals: DAILY_ADHKAR_GOALS, countsToday: {}, todayKey: "2026-12-02", tomorrowKey: "2026-12-03" });
    expect(plan).toHaveLength(2);
    expect(plan[0].undone).toBe(DAILY_ADHKAR_GOALS.length);
  });

  it("المواعيد المقترحة صالحة الصيغة ومفاتيح الترجمة موجودة", () => {
    for (const time of ADHKAR_REMINDER_PRESETS) expect(time).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
    for (const key of ["dhikrReminders.title", "dhikrReminders.hint", "dhikrReminders.on", "dhikrReminders.off", "dhikrReminders.times", "dhikrReminders.denied", "adhkar.notif.title", "adhkar.notif.body"] as const) {
      expect(uiAr[key], key).toBeTruthy();
      expect(uiEn[key], key).toBeTruthy();
    }
  });
});
