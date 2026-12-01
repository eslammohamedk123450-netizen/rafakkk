import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { DISPUTED_HADITH, DISPUTED_HADITH_LABEL, isDisputedHadith } from "../lib/content/hadith-disputed";

const dir = new URL("../data/source/", import.meta.url);
const weakWord = /daif|da'if|weak|munkar|mawdu|fabricated/i;

describe("علامة الحديث المختلف في درجته", () => {
  it("كل حديث ضعّفه أحد المحدثين في نسخة المصدر موسوم بالعلامة", () => {
    const missing: string[] = [];
    for (const name of readdirSync(dir).filter((n) => n.endsWith("-hadith.json"))) {
      const items = JSON.parse(readFileSync(new URL(name, dir), "utf8")).items ?? {};
      for (const [reference, item] of Object.entries<{ grades?: { grade: string }[] }>(items)) {
        if ((item.grades ?? []).some((g) => weakWord.test(g.grade)) && !isDisputedHadith(reference)) missing.push(reference);
      }
    }
    expect(missing).toEqual([]);
  });

  it("القائمة لا تحوي إلا أحاديث موجودة في بيانات المصدر", () => {
    const known = new Set<string>();
    for (const name of readdirSync(dir).filter((n) => n.endsWith("-hadith.json"))) {
      for (const key of Object.keys(JSON.parse(readFileSync(new URL(name, dir), "utf8")).items ?? {})) known.add(key);
    }
    for (const reference of DISPUTED_HADITH) expect(known.has(reference), reference).toBe(true);
  });

  it("الشاشة تعرض العلامة للحديث المختلف فيه فقط ولا تعرض الدرجات", () => {
    const screen = readFileSync(new URL("../components/section-browser.tsx", import.meta.url), "utf8");
    expect(screen).toContain("isDisputedHadith(item.reference)");
    expect(screen).toContain("DISPUTED_HADITH_LABEL");
    expect(screen).not.toMatch(/item\.grade|item\.gradeBy/);
    expect(DISPUTED_HADITH_LABEL).toBe("مختلف في درجته");
  });
});
