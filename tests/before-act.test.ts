import { describe, expect, it } from "vitest";
import { BEFORE_ACT_SITUATIONS, resolveBeforeActLink } from "../lib/content/before-act-data";

// حارس قسم «قبل أن تقدم»: قسم فهرس لا يضيف محتوى شرعيًا، وقيمته في الروابط؛
// فالحارس يثبت أن كل رابط يفتح قسمًا وموضوعًا موجودين فعلًا في سجل الشاشات.
describe("قبل أن تقدم", () => {
  it("فيه عشرة مواقف", () => {
    expect(BEFORE_ACT_SITUATIONS.length).toBe(10);
    expect(new Set(BEFORE_ACT_SITUATIONS.map((s) => s.id)).size).toBe(10);
  });

  it("كل رابط يحل إلى قسم وموضوع موجودين وعنوانه هو عنوان الموضوع نفسه", () => {
    for (const situation of BEFORE_ACT_SITUATIONS) {
      expect(situation.links.length, situation.id).toBeGreaterThanOrEqual(2);
      expect(situation.links.length, situation.id).toBeLessThanOrEqual(5);
      const seen = new Set<string>();
      for (const link of situation.links) {
        const key = link.route + "|" + link.sectionId + "|" + link.topicId;
        expect(seen.has(key), "رابط مكرر في " + situation.id).toBe(false);
        seen.add(key);
        const resolved = resolveBeforeActLink(link);
        expect(resolved, situation.id + " -> " + key).toBeTruthy();
        expect(resolved!.title.length).toBeGreaterThan(0);
        expect(resolved!.sectionTitle.length).toBeGreaterThan(0);
      }
    }
  });

  it("العناوين والمقدمات عربية بلا إنجليزية ولا روابط", () => {
    for (const situation of BEFORE_ACT_SITUATIONS) {
      expect(situation.title, situation.id).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(situation.intro, situation.id).not.toMatch(/[A-Za-z]|https?:|www\./);
    }
  });

  it("لا يكرر القسم درس «مشكلتك»: مواقفه إقدام لا مشكلات", () => {
    for (const situation of BEFORE_ACT_SITUATIONS) {
      expect(situation.title.startsWith("قبل"), situation.id).toBe(true);
      for (const link of situation.links) {
        expect(link.route, situation.id).not.toBe("/problems");
      }
    }
  });
});
