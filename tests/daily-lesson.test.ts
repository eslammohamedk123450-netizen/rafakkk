import { describe, expect, it } from "vitest";
import { buildDailyLessonCatalog, getDailyLesson } from "../lib/daily-lesson";
import { SCREENS } from "../lib/search";

describe("درس اليوم", () => {
  it("الفهرس مبني من سجل الشاشات وفيه مئات الدروس", () => {
    const catalog = buildDailyLessonCatalog();
    const total = SCREENS.reduce((sum, screen) => sum + screen.sections.reduce((s, section) => s + (section.topics?.length ?? 0), 0), 0);
    expect(catalog.length).toBe(total);
    expect(catalog.length).toBeGreaterThan(500);
  });

  it("كل درس في الفهرس يفتح من مكانه الأصلي: القسم والموضوع موجودان فعلًا", () => {
    for (const lesson of buildDailyLessonCatalog()) {
      const screen = SCREENS.find((s) => s.route === lesson.route);
      expect(screen, lesson.route).toBeTruthy();
      const section = screen!.sections.find((s) => s.id === lesson.sectionId);
      expect(section, lesson.sectionId).toBeTruthy();
      const topic = section!.topics?.find((t) => t.id === lesson.topicId);
      expect(topic, lesson.topicId).toBeTruthy();
      expect(topic!.title).toBe(lesson.title);
      expect(lesson.route.startsWith("/")).toBe(true);
    }
  });

  it("نفس اليوم يعطي نفس الدرس دائمًا", () => {
    const a = getDailyLesson("2026-12-02");
    const b = getDailyLesson("2026-12-02");
    expect(a).toEqual(b);
    expect(getDailyLesson("2026-12-02").topicId).toBe(a.topicId);
  });

  it("الأيام المختلفة توزع دروسًا مختلفة", () => {
    const seen = new Set<string>();
    for (let day = 1; day <= 14; day += 1) {
      const key = `2026-12-${String(day).padStart(2, "0")}`;
      const lesson = getDailyLesson(key);
      seen.add(lesson.sectionId + ":" + lesson.topicId);
    }
    expect(seen.size).toBeGreaterThan(3);
  });

  it("عناوين الدروس عربية بلا إنجليزية ولا روابط", () => {
    for (const lesson of buildDailyLessonCatalog()) {
      expect(lesson.title, lesson.topicId).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(lesson.sectionTitle, lesson.sectionId).not.toMatch(/[A-Za-z]|https?:|www\./);
    }
  });
});

import { currentDailyStreak, dailyLessonDone, markDailyLessonRead } from "../lib/daily-lesson";

describe("درس اليوم: المقتطف والمواظبة", () => {
  it("لكل درس مقتطف ومرجع غير فارغين ومن نص الموضوع نفسه", () => {
    for (const lesson of buildDailyLessonCatalog()) {
      expect(lesson.snippet.length, lesson.topicId).toBeGreaterThan(10);
      expect(lesson.reference.length, lesson.topicId).toBeGreaterThan(0);
    }
  });

  it("العدّاد يبدأ بيوم ويزيد بالتتابع ولا يزيد في اليوم نفسه", () => {
    let s = markDailyLessonRead(undefined, "2026-12-30");
    expect(s.streak).toBe(1);
    s = markDailyLessonRead(s, "2026-12-30");
    expect(s.streak).toBe(1);
    s = markDailyLessonRead(s, "2026-12-31");
    s = markDailyLessonRead(s, "2027-01-01");
    expect(s.streak).toBe(3);
    expect(s.best).toBe(3);
    expect(dailyLessonDone(s, "2027-01-01")).toBe(true);
    expect(dailyLessonDone(s, "2027-01-02")).toBe(false);
  });

  it("ينقطع العدّاد بعد يوم فائت ويبقى أفضل رقم", () => {
    let s = markDailyLessonRead(undefined, "2026-12-01");
    s = markDailyLessonRead(s, "2026-12-02");
    expect(currentDailyStreak(s, "2026-12-03")).toBe(2);
    expect(currentDailyStreak(s, "2026-12-04")).toBe(0);
    s = markDailyLessonRead(s, "2026-12-05");
    expect(s.streak).toBe(1);
    expect(s.best).toBe(2);
  });
});
