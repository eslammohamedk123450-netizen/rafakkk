import { describe, expect, it } from "vitest";
import { buildSearchEntries, searchAll } from "../lib/search";

describe("البحث الشامل", () => {
  it("يفهرس المواضيع والأحاديث والقصص", () => {
    const kinds = new Set(buildSearchEntries().map((entry) => entry.kind));
    expect(kinds.has("topic") && kinds.has("hadith") && kinds.has("story")).toBe(true);
  });
  it("يجد موضوع الغيبة بكلمة بدون تشكيل وبهمزات مختلفة", () => {
    expect(searchAll("الغيبة").some((entry) => entry.id === "topic:tongue:gheeba")).toBe(true);
    expect(searchAll("المهر").some((entry) => entry.id === "topic:mahr:mahr-basics")).toBe(true);
  });
  it("يعطي نتائج فارغة لاستعلام فارغ أو غير موجود", () => {
    expect(searchAll("   ")).toEqual([]);
    expect(searchAll("كلمةغيرموجودةإطلاقا")).toEqual([]);
  });
  it("كل نتيجة موضوع لها قسم وموضوع للانتقال المباشر", () => {
    for (const entry of buildSearchEntries().filter((e) => e.kind === "topic")) {
      expect(entry.params?.section && entry.params?.topic, entry.id).toBeTruthy();
    }
  });
  it("لا إنجليزي في النصوص الظاهرة", () => {
    expect(JSON.stringify(searchAll("الصلاة").map((e) => e.title))).not.toMatch(/[A-Za-z]/);
  });
});

describe("بحث شاشات الأدوات", () => {
  it("قبل أن تقدم وقصص الصبر والمعلومات السريعة وتدبر اليوم تظهر في البحث وتفتح شاشتها", () => {
    const routes = new Set(buildSearchEntries().filter((e) => e.id.startsWith("tool:")).map((e) => e.route));
    expect([...routes].sort()).toEqual(["/before-act", "/facts", "/sabr-stories", "/tadabbur"]);
    expect(searchAll("قبل أن تسافر").some((e) => e.route === "/before-act")).toBe(true);
    expect(searchAll("عند الهم والكرب").some((e) => e.route === "/sabr-stories")).toBe(true);
    expect(searchAll("عدد آيات السور").some((e) => e.route === "/facts")).toBe(true);
    expect(searchAll("تدبر").some((e) => e.route === "/tadabbur")).toBe(true);
  });
});
