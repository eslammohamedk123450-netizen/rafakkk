import { describe, expect, it } from "vitest";
import { ADHKAR_EXTRA_CONTENT } from "../lib/content/adhkar-extra";
import { BUILTIN_CONTENT } from "../lib/content/seed";

describe("أذكار إضافية من حصن المسلم", () => {
  it("كل مادة لها مصدر مسمى ورقم حديث ودرجة، بلا حروف لاتينية", () => {
    expect(ADHKAR_EXTRA_CONTENT.length).toBeGreaterThanOrEqual(30);
    const ids = new Set(BUILTIN_CONTENT.map((e) => e.id));
    expect(ids.size).toBe(BUILTIN_CONTENT.length);
    for (const e of ADHKAR_EXTRA_CONTENT) {
      expect(e.body.trim().length).toBeGreaterThan(5);
      expect(e.sourceReference).toMatch(/[٠-٩]+؛ حصن المسلم، رقم [٠-٩]+؛ (صحيح|حسن)$/);
      expect(e.sourceUrl).toMatch(/^https:\/\/sunnah\.com\/hisn:\d+$/);
      expect(e.title + e.sourceName + e.sourceReference).not.toMatch(/[A-Za-z]/);
      expect(e.title).not.toMatch(/(الإفتاء|الأوقاف)/);
    }
  });
  it("قسم التسبيح والتهليل فيه محتوى", () => {
    expect(BUILTIN_CONTENT.filter((e) => e.category === "tasbih").length).toBeGreaterThanOrEqual(5);
  });
});
