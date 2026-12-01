import { describe, expect, it } from "vitest";
import {
  getHijriMonth,
  gregorianToHijri,
  hijriToGregorian,
  UMM_AL_QURA_MONTHS,
} from "../lib/hijri/umalqura";

describe("تحويل تقويم أم القرى", () => {
  it.each([
    ["2026-12-01", 1448, 6, 21],
    ["2026-06-16", 1448, 1, 1],
    ["2026-06-25", 1448, 1, 10],
    ["2027-02-08", 1448, 9, 1],
    ["2027-03-09", 1448, 10, 1],
    ["2027-05-16", 1448, 12, 10],
   ] as const)("%s يطابق اليوم الهجري المتوقع", (gregorianDate, year, month, day) => {
    expect(gregorianToHijri(gregorianDate)).toMatchObject({ year, month, day });
  });

  it("يحتوي كل شهر مدعوم على ٢٩ أو ٣٠ يومًا، بلا فجوات بين الشهور", () => {
    for (let index = 0; index < UMM_AL_QURA_MONTHS.length; index++) {
      const current = UMM_AL_QURA_MONTHS[index];
      expect([29, 30]).toContain(current.days);
      if (index < UMM_AL_QURA_MONTHS.length - 1) {
        const next = UMM_AL_QURA_MONTHS[index + 1];
        expect(next.startEpochDay - current.startEpochDay).toBe(current.days);
      }
    }
  });

  it("يعيد كل أيام سنة ١٤٤٨ ذهابًا وإيابًا دون فقدان يوم", () => {
    const months = UMM_AL_QURA_MONTHS.filter((entry) => entry.year === 1448);
    expect(months).toHaveLength(12);

    let totalDays = 0;
    for (const month of months) {
      totalDays += month.days;
      for (let day = 1; day <= month.days; day++) {
        const gregorian = hijriToGregorian(month.year, month.month, day);
        expect(gregorian).not.toBeNull();
        expect(gregorianToHijri(gregorian!)).toMatchObject({
          year: month.year,
          month: month.month,
          day,
        });
      }
    }
    expect(totalDays).toBe(355);
  });

  it("يرفض الأيام غير الصالحة والتواريخ خارج النطاق دون تقويم بديل", () => {
    expect(hijriToGregorian(1448, 1, 30)).toBeNull();
    expect(hijriToGregorian(1448, 13, 1)).toBeNull();
    expect(gregorianToHijri("2024-01-01")).toBeNull();
    expect(gregorianToHijri("2032-01-01")).toBeNull();
    expect(gregorianToHijri("2026-02-30")).toBeNull();
    expect(getHijriMonth(1448, 13)).toBeNull();
  });
});
