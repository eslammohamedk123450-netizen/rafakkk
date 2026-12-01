import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FAMILY_SECTIONS } from "../lib/content/family-data";

// أحاديث حياة النبي ﷺ المضافة لكل موضوع من مواضيع الأسرة: النص المعروض مقطع حرفي من
// النسخة الكاملة المحفوظة في data/source/family-life-hadith.json (من الكتب الستة)،
// والإسناد مقصوص من العرض، والدرجة موثقة من التخريج المحفوظ.

type SourceItem = {
  book: string;
  hadithnumber: number;
  reference: string;
  grades: { grade: string; name: string }[];
  fullText: string;
};

const LIFE_HADITH_SOURCE: { items: Record<string, SourceItem> } = JSON.parse(
  readFileSync(new URL("../data/source/family-life-hadith.json", import.meta.url), "utf8")
);

function lettersOnly(value: string): string {
  return value
    .replace(/[^ء-ي]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");
}

const ALL_TOPICS = FAMILY_SECTIONS.flatMap((section) => section.topics ?? []);

describe("أحاديث حياة النبي ﷺ في قسم الأسرة", () => {
  it("كل مرجع في ملف المصدر مستخدم مرة واحدة على الأقل", () => {
    const usedRefs = new Set(
      ALL_TOPICS.flatMap((topic) => topic.items)
        .filter((item) => item.type === "hadith" && item.reference in LIFE_HADITH_SOURCE.items)
        .map((item) => item.reference)
    );
    expect(usedRefs.size).toBe(Object.keys(LIFE_HADITH_SOURCE.items).length);
  });

  it("النص المعروض مقطع حرفي من النسخة الكاملة المحفوظة", () => {
    for (const topic of ALL_TOPICS) {
      for (const item of topic.items) {
        if (item.type !== "hadith" || !(item.reference in LIFE_HADITH_SOURCE.items)) continue;
        const source = LIFE_HADITH_SOURCE.items[item.reference];
        expect(lettersOnly(source.fullText).includes(lettersOnly(item.text)), item.reference).toBe(true);
        expect(item.text.length, item.reference).toBeGreaterThan(30);
      }
    }
  });

  it("لا إسناد في النص المعروض", () => {
    const isnadMarkers = ["حَدَّثَنَا", "أَخْبَرَنَا", "حَدَّثَنِي", "أَخْبَرَنِي", "عَنْ عَائِشَةَ، قَالَتْ", "‏"];
    for (const topic of ALL_TOPICS) {
      for (const item of topic.items) {
        if (item.type !== "hadith" || !(item.reference in LIFE_HADITH_SOURCE.items)) continue;
        for (const marker of isnadMarkers) {
          expect(item.text, `${item.reference}: ${marker}`).not.toContain(marker);
        }
        expect(item.text, item.reference).not.toMatch(/قال أبو عيسى|قال أبو داود|وفي الباب/);
      }
    }
  });

  it("كل حديث مضاف درجته صحيح أو حسن موثقة ولا ضعيف في تخريجه", () => {
    for (const topic of ALL_TOPICS) {
      for (const item of topic.items) {
        if (item.type !== "hadith" || !(item.reference in LIFE_HADITH_SOURCE.items)) continue;
        expect(["صحيح", "حسن", "حسن صحيح"], item.reference).toContain(item.grade);
        expect(item.gradeBy && item.gradeBy.length, item.reference).toBeTruthy();
        const source = LIFE_HADITH_SOURCE.items[item.reference];
        const weak = source.grades.filter((entry) => /Daif|Mawdu|Munkar|Shadh/i.test(entry.grade));
        expect(weak, item.reference).toEqual([]);
        if (source.book === "bukhari" || source.book === "muslim") {
          expect(item.grade, item.reference).toBe("صحيح");
        } else {
          const strong = source.grades.filter((entry) => /Sahih|Hasan/i.test(entry.grade));
          expect(strong.length, item.reference).toBeGreaterThan(0);
        }
      }
    }
  });

  it("كل موضوع من مواضيع الأسرة الأربعة عشر له حديث نبوي واحد على الأقل", () => {
    for (const topic of ALL_TOPICS) {
      const count = topic.items.filter((item) => item.type === "hadith").length;
      expect(count, topic.id).toBeGreaterThanOrEqual(1);
    }
  });
});
