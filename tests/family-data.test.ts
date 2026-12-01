import { describe, expect, it } from "vitest";
import { FAMILY_SECTIONS } from "../lib/content/family-data";
import { getQuranVerse } from "../lib/quran";

const hasLatin = /[A-Za-z]/;

describe("محتوى قسم الأسرة", () => {
  it("يحتوي على الأقسام الثلاثة المطلوبة", () => {
    expect(FAMILY_SECTIONS.map((section) => section.title)).toEqual([
      "حسن العشرة بين الزوجين",
      "تربية الأبناء",
      "بر الوالدين",
    ]);
  });

  it("يحتوي كل قسم على أربع إلى ست نقاط", () => {
    for (const section of FAMILY_SECTIONS) {
      expect(section.points.length).toBeGreaterThanOrEqual(4);
      expect(section.points.length).toBeLessThanOrEqual(6);
    }
    expect(FAMILY_SECTIONS.reduce((sum, section) => sum + section.points.length, 0)).toBeGreaterThanOrEqual(12);
  });

  it("يطابق نص كل آية بيانات المصحف حرفيًا", () => {
    for (const section of FAMILY_SECTIONS) {
      for (const point of section.points) {
        expect(point.evidence.type).toBe("quran");
        const match = /سورة (.+)، الآية ([٠-٩]+)/.exec(point.evidence.reference);
        expect(match, point.id).not.toBeNull();
        const surahNames: Record<string, number> = {
          "البقرة": 2,
          "النساء": 4,
          "الإسراء": 17,
          "الروم": 30,
          "لقمان": 31,
          "الفرقان": 25,
          "التحريم": 66,
        };
        const surah = surahNames[match![1]];
        const ayah = Number(match![2].replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))));
        const sourceText = getQuranVerse(surah, ayah)?.text;
        if (surah === 2 && ayah === 187) {
          expect(sourceText?.includes(point.evidence.text), point.id).toBe(true);
        } else {
          expect(sourceText).toBe(point.evidence.text);
        }
        if (point.id === "spouses-closeness") {
          expect(point.evidence.text).toBe("هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ");
        }
        expect(point.evidence.text.length).toBeGreaterThan(5);
      }
    }
  });

  it("يبقي كل النصوص الظاهرة عربية ولا يحتوي روابط أو حقول روابط", () => {
    for (const section of FAMILY_SECTIONS) {
      for (const text of [section.title, section.description]) expect(text).not.toMatch(hasLatin);
      expect("url" in section).toBe(false);
      for (const point of section.points) {
        for (const text of [point.title, point.paragraph, point.evidence.reference, point.evidence.text]) {
          expect(text).not.toMatch(hasLatin);
        }
        expect("url" in point).toBe(false);
        expect("url" in point.evidence).toBe(false);
      }
    }
  });

  it("لا يحتوي المحتوى على أحاديث بلا توثيق؛ جميع الأدلة آيات من المصحف", () => {
    for (const section of FAMILY_SECTIONS) {
      for (const point of section.points) expect(point.evidence.type).toBe("quran");
    }
  });
});
