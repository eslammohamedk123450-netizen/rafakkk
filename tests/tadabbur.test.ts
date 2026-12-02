import { describe, expect, it } from "vitest";
import { TADABBUR_ENTRIES, getDailyTadabbur } from "../lib/content/tadabbur-data";
import { getQuranVerse } from "../lib/quran";
import { getAyahTafsir } from "../lib/quran/tafsir";

// حارس تدبر اليوم: كل مدخل يشير إلى آية موجودة في بيانات المصحف ولها معنى في التفسير الميسر،
// والسؤال والعمل ثنائيا اللغة (عربية بلا لاتينية وإنجليزية بلا عربية)، واختيار اليوم ثابت.
describe("تدبر اليوم", () => {
  it("كل مدخل له آية موجودة في المصحف ومعنى موجود في التفسير الميسر", () => {
    for (const e of TADABBUR_ENTRIES) {
      expect(getQuranVerse(e.surah, e.ayah), e.id).toBeTruthy();
      const meaning = getAyahTafsir(e.surah, e.ayah);
      expect(Boolean(meaning && meaning.length > 10), e.id).toBe(true);
    }
  });

  it("المعرفات فريدة", () => {
    expect(new Set(TADABBUR_ENTRIES.map((e) => e.id)).size).toBe(TADABBUR_ENTRIES.length);
  });

  it("السؤال والعمل: العربية بلا حروف لاتينية والإنجليزية بلا حروف عربية", () => {
    for (const e of TADABBUR_ENTRIES) {
      expect(e.question.ar + " " + e.action.ar, e.id).not.toMatch(/[A-Za-z]/);
      expect(e.question.en + " " + e.action.en, e.id).not.toMatch(/[ء-ي]/);
    }
  });

  it("اختيار تدبر اليوم ثابت لنفس اليوم وداخل القائمة دائمًا", () => {
    expect(getDailyTadabbur("2026-12-02")).toBe(getDailyTadabbur("2026-12-02"));
    for (const key of ["2026-01-01", "2026-06-15", "2026-12-31", "2027-03-20"]) {
      expect(TADABBUR_ENTRIES).toContain(getDailyTadabbur(key));
    }
  });
});
