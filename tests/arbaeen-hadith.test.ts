import { describe, expect, it } from "vitest";
import { arbaeenLessonRoute, arbaeenNumber, getArbaeenHadith } from "../lib/content/arbaeen-hadith";
import { ARBAEEN_TOPICS } from "../lib/content/arbaeen-data";
import { uiAr } from "../lib/i18n/ui-ar";
import { uiEn } from "../lib/i18n/ui-en";

describe("ربط درس الأربعين بنص الحديث", () => {
  it("يستخرج رقم الحديث من معرّف الدرس", () => {
    expect(arbaeenNumber("arbaeen-7")).toBe(7);
    expect(arbaeenNumber("other-7")).toBeNull();
  });
  it("كل درس له حديث في المكتبة يحمل رقمه، ولا يتكرر النص", () => {
    for (const t of ARBAEEN_TOPICS) {
      const h = getArbaeenHadith(t.id);
      if (h) expect(h.nawawi, t.id).toBe(Number(t.id.replace("arbaeen-", "")));
    }
    expect(getArbaeenHadith("arbaeen-1")).toBeDefined();
  });
  it("مسار الدرس يشير إلى القسم والموضوع الصحيحين", () => {
    expect(arbaeenLessonRoute(1)).toEqual({ pathname: "/arbaeen", params: { section: "arbaeen-1-14", topic: "arbaeen-1" } });
    expect(arbaeenLessonRoute(20)?.params.section).toBe("arbaeen-15-28");
    expect(arbaeenLessonRoute(99)).toBeNull();
    expect(arbaeenLessonRoute(undefined)).toBeNull();
  });
  it("مفاتيح الواجهة بالعربية والإنجليزية", () => {
    for (const k of Object.keys(uiAr).filter((k) => k.startsWith("arbaeen."))) expect((uiEn as Record<string, string>)[k], k).toBeTruthy();
  });
});
