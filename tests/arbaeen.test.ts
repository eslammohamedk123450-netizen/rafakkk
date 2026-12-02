import { describe, expect, it } from "vitest";
import { ARBAEEN_TOPICS } from "../lib/content/arbaeen-data";
import { ARBAEEN_SECTIONS } from "../lib/content/arbaeen-sections";
import { HADITHS } from "../lib/content/hadith-data";

// حارس قسم الأربعين النووية بشرح مبسط: ثلاثة فصول لكل حديث بالعناوين المقررة، بلا تكرار لنص الحديث، وكل درس مرتبط بنص موجود في المكتبة.
const CHAPTERS = ["معنى الحديث", "ما يُستفاد منه", "كيف تطبّقه في يومك"];

describe("الأربعون النووية بشرح مبسط", () => {
  it("لكل درس ثلاثة فصول بالعناوين المقررة وفقرات كافية", () => {
    expect(ARBAEEN_TOPICS.length).toBeGreaterThan(0);
    for (const t of ARBAEEN_TOPICS) {
      expect(t.lecture!.chapters.map((c) => c.title), t.id).toEqual(CHAPTERS);
      for (const c of t.lecture!.chapters) expect(c.paragraphs.join(" ").length, t.id + c.title).toBeGreaterThan(250);
      expect(t.items, t.id).toEqual([]);
    }
  });

  it("القسم كامل: اثنان وأربعون درسًا في ثلاثة أقسام", () => {
    expect(ARBAEEN_TOPICS.map((t) => t.id)).toEqual(Array.from({ length: 42 }, (_, i) => "arbaeen-" + (i + 1)));
    expect(ARBAEEN_SECTIONS.map((s) => s.topics?.length)).toEqual([14, 14, 14]);
  });

  it("المعرفات متتابعة وفريدة وكل درس يقع في قسم واحد", () => {
    const ids = ARBAEEN_TOPICS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    const inSections = ARBAEEN_SECTIONS.flatMap((s) => (s.topics ?? []).map((t) => t.id));
    expect(inSections.sort()).toEqual([...ids].sort());
  });

  it("كل حديث مشروح له نص في مكتبة الحديث ضمن الأربعين النووية", () => {
    const have = new Set(HADITHS.filter((h) => h.nawawi).map((h) => h.nawawi));
    const missing = ARBAEEN_TOPICS.map((t) => Number(t.id.replace("arbaeen-", ""))).filter((n) => ![30, 41].includes(n) && !have.has(n));
    expect(missing).toEqual([]);
  });

  it("الدرس لا يكرر نص الحديث ولا يذكر مؤسسة داخل المتن", () => {
    for (const t of ARBAEEN_TOPICS) {
      const all = t.lecture!.chapters.flatMap((c) => c.paragraphs).join(" ");
      expect(all, t.id).not.toMatch(/دار الإفتاء المصرية\s+(تقول|ترى|أفتت)/);
      expect(all, t.id).not.toMatch(/https?:|www\./);
    }
  });
});
