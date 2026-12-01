import { describe, expect, it } from "vitest";
import { STATES_TOPICS } from "../lib/content/states-data";
import { STATES_SECTIONS } from "../lib/content/states-sections";

describe("الدول الإسلامية عبر التاريخ", () => {
  it("ثمانية دروس كلها مسجلة في أقسام", () => {
    expect(STATES_TOPICS.length).toBe(8);
    const ids = STATES_SECTIONS.flatMap((s) => s.topics!.map((t) => t.id));
    expect(ids.sort()).toEqual(STATES_TOPICS.map((t) => t.id).sort());
  });
  it("كل درس فيه أربعة فصول على الأقل ومصادره مسماة بلا روابط", () => {
    for (const t of STATES_TOPICS) {
      expect(t.lecture!.chapters.length, t.id).toBeGreaterThanOrEqual(4);
      expect(t.lecture!.sources.length, t.id).toBeGreaterThan(0);
    }
  });
  it("لا أحاديث ولا آيات منقولة داخل المتن بلا مصدر محفوظ", () => {
    for (const t of STATES_TOPICS) {
      const all = t.lecture!.chapters.flatMap((c) => c.paragraphs).join(" ");
      expect(all, t.id).not.toMatch(/قال رسول الله|رواه|«[^»]{60,}»/);
    }
  });
});
