import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CHALLENGES } from "../lib/content/challenges-data";
import { addDays, bestStreak, canCheck, completedCount, currentStreak, dayIndex, runStatus, startRun, toggleToday } from "../lib/challenges/logic";
import { getQuranVerse } from "../lib/quran";

const HADITH: Record<string, { standardNumber: number; fullText: string }> = JSON.parse(readFileSync(new URL("../data/source/challenges-hadith.json", import.meta.url), "utf8"));
const arDigits = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
function letters(v: string) {
  return v.replace(/ٰ/g, "ا").replace(/[ً-ْ]/g, "").replace(/ـ/g, "").replace(/ٱ/g, "ا").replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}

describe("تحديات الطاعة: المحتوى", () => {
  it("أربعة تحديات بسبع مهام وبدليل من مصدر مقروء", () => {
    expect(CHALLENGES.map((c) => c.id)).toEqual(["silat-rahim", "small-sadaqa", "istighfar", "honor-parents"]);
    for (const c of CHALLENGES) {
      expect(c.tasks.length, c.id).toBe(7);
      expect(c.evidence.length, c.id).toBeGreaterThan(0);
      expect(c.title + c.intro + c.tasks.join("")).not.toMatch(/[A-Za-z0-9]/);
      for (const e of c.evidence) {
        if (e.kind === "hadith") {
          const h = HADITH[e.reference];
          expect(h, e.reference).toBeDefined();
          expect(arDigits(e.reference)).toContain(String(h.standardNumber));
          expect(letters(h.fullText).includes(letters(e.text)), e.reference).toBe(true);
        } else {
          expect(getQuranVerse(e.quran!.surah, e.quran!.ayah), e.reference).toBeTruthy();
        }
      }
    }
  });
});

describe("تحديات الطاعة: السلسلة", () => {
  const start = "2026-12-01";
  it("العلامة لليوم الحالي داخل المدة فقط", () => {
    const run = startRun("istighfar", 7, start);
    expect(dayIndex(run, start)).toBe(1);
    expect(canCheck(run, addDays(start, 6))).toBe(true);
    expect(canCheck(run, addDays(start, 7))).toBe(false);
    expect(canCheck(run, addDays(start, -1))).toBe(false);
    expect(toggleToday(run, addDays(start, 9))).toBe(run);
  });
  it("السلسلة تزيد بالأيام المتتالية وتنقطع بيوم فائت، ولا تنقطع قبل انتهاء اليوم", () => {
    let run = startRun("istighfar", 7, start);
    for (const n of [0, 1, 2]) run = toggleToday(run, addDays(start, n));
    expect(currentStreak(run, addDays(start, 2))).toBe(3);
    expect(currentStreak(run, addDays(start, 3))).toBe(3);
    expect(currentStreak(run, addDays(start, 4))).toBe(0);
    run = toggleToday(run, addDays(start, 4));
    expect(bestStreak(run)).toBe(3);
    expect(completedCount(run)).toBe(4);
    expect(currentStreak(run, addDays(start, 4))).toBe(1);
  });
  it("إلغاء العلامة يعيد الحساب، والتحدي ينتهي بعد مدته، وعبور الشهر سليم", () => {
    let run = startRun("small-sadaqa", 30, "2026-12-20");
    run = toggleToday(run, "2026-12-20");
    run = toggleToday(run, "2026-12-20");
    expect(completedCount(run)).toBe(0);
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(runStatus(run, "2027-01-18")).toBe("active");
    expect(runStatus(run, "2027-01-19")).toBe("finished");
  });
});
