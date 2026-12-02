import { getLang } from "@/lib/i18n/core";

export type HijriMonth = {
  year: number;
  month: number;
  monthName: string;
  gregorianStart: string;
  days: number;
  startEpochDay: number;
};

export type HijriDate = {
  year: number;
  month: number;
  day: number;
  monthName: string;
  gregorianDate: string;
};

const DAY_MS = 86_400_000;

// Month starts follow the Umm al-Qura civil calendar for 1447–1452 AH.
// Data: HijriLive, "Hijri month starts and key Islamic dates, 1447 to 1452 AH".
// Licensed CC BY 4.0: https://github.com/RB9744/hijri-calendar-umm-al-qura
const MONTH_NAMES = [
  "محرم",
  "صفر",
  "ربيع الأول",
  "ربيع الآخر",
  "جمادى الأولى",
  "جمادى الآخرة",
  "رجب",
  "شعبان",
  "رمضان",
  "شوال",
  "ذو القعدة",
  "ذو الحجة",
] as const;

const MONTH_NAMES_EN = ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhirah", "Rajab", "Shaban", "Ramadan", "Shawwal", "Dhu al-Qadah", "Dhu al-Hijjah"] as const;
const monthLabel = (month: number) => (getLang() === "en" ? MONTH_NAMES_EN : MONTH_NAMES)[month - 1];
const MONTH_STARTS: readonly (readonly [number, number, string, number])[] = [
  [1447, 1, "2025-06-26", 30],
  [1447, 2, "2025-07-26", 29],
  [1447, 3, "2025-08-24", 30],
  [1447, 4, "2025-09-23", 30],
  [1447, 5, "2025-10-23", 30],
  [1447, 6, "2025-11-22", 29],
  [1447, 7, "2025-12-21", 30],
  [1447, 8, "2026-01-20", 29],
  [1447, 9, "2026-02-18", 30],
  [1447, 10, "2026-03-20", 29],
  [1447, 11, "2026-04-18", 30],
  [1447, 12, "2026-05-18", 29],
  [1448, 1, "2026-06-16", 29],
  [1448, 2, "2026-07-15", 30],
  [1448, 3, "2026-08-14", 29],
  [1448, 4, "2026-09-12", 30],
  [1448, 5, "2026-10-12", 30],
  [1448, 6, "2026-11-11", 29],
  [1448, 7, "2026-12-10", 30],
  [1448, 8, "2027-01-09", 30],
  [1448, 9, "2027-02-08", 29],
  [1448, 10, "2027-03-09", 30],
  [1448, 11, "2027-04-08", 29],
  [1448, 12, "2027-05-07", 30],
  [1449, 1, "2027-06-06", 29],
  [1449, 2, "2027-07-05", 29],
  [1449, 3, "2027-08-03", 30],
  [1449, 4, "2027-09-02", 29],
  [1449, 5, "2027-10-01", 30],
  [1449, 6, "2027-10-31", 29],
  [1449, 7, "2027-11-29", 30],
  [1449, 8, "2027-12-29", 30],
  [1449, 9, "2028-01-28", 29],
  [1449, 10, "2028-02-26", 30],
  [1449, 11, "2028-03-27", 30],
  [1449, 12, "2028-04-26", 29],
  [1450, 1, "2028-05-25", 30],
  [1450, 2, "2028-06-24", 29],
  [1450, 3, "2028-07-23", 30],
  [1450, 4, "2028-08-22", 29],
  [1450, 5, "2028-09-20", 29],
  [1450, 6, "2028-10-19", 30],
  [1450, 7, "2028-11-18", 29],
  [1450, 8, "2028-12-17", 30],
  [1450, 9, "2029-01-16", 29],
  [1450, 10, "2029-02-14", 30],
  [1450, 11, "2029-03-16", 30],
  [1450, 12, "2029-04-15", 29],
  [1451, 1, "2029-05-14", 30],
  [1451, 2, "2029-06-13", 30],
  [1451, 3, "2029-07-13", 30],
  [1451, 4, "2029-08-12", 29],
  [1451, 5, "2029-09-10", 29],
  [1451, 6, "2029-10-09", 30],
  [1451, 7, "2029-11-08", 29],
  [1451, 8, "2029-12-07", 29],
  [1451, 9, "2030-01-05", 30],
  [1451, 10, "2030-02-04", 30],
  [1451, 11, "2030-03-06", 29],
  [1451, 12, "2030-04-04", 30],
  [1452, 1, "2030-05-04", 30],
  [1452, 2, "2030-06-03", 29],
  [1452, 3, "2030-07-02", 30],
  [1452, 4, "2030-08-01", 30],
  [1452, 5, "2030-08-31", 29],
  [1452, 6, "2030-09-29", 29],
  [1452, 7, "2030-10-28", 30],
  [1452, 8, "2030-11-27", 29],
  [1452, 9, "2030-12-26", 29],
  [1452, 10, "2031-01-24", 30],
  [1452, 11, "2031-02-23", 29],
  [1452, 12, "2031-03-24", 30],
];

function parseGregorianDate(value: string): number | null {
  const match = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/.exec(value);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1000 || month < 1 || month > 12 || day < 1 || day > 31) return null;

  const timestamp = Date.UTC(year, month - 1, day);
  const parsed = new Date(timestamp);
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() + 1 !== month ||
    parsed.getUTCDate() !== day
  ) {
    return null;
  }
  return Math.floor(timestamp / DAY_MS);
}

function toGregorianKey(epochDay: number): string {
  const date = new Date(epochDay * DAY_MS);
  const year = String(date.getUTCFullYear()).padStart(4, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function toEpochDay(value: string): number {
  return Math.floor(Date.parse(value + "T00:00:00Z") / DAY_MS);
}

export const UMM_AL_QURA_MONTHS: readonly HijriMonth[] = MONTH_STARTS.map(
  ([year, month, gregorianStart, days]) => ({
    year,
    month,
    get monthName() {
      return monthLabel(month);
    },
    gregorianStart,
    days,
    startEpochDay: toEpochDay(gregorianStart),
  }),
);

export const MIN_HIJRI_YEAR = UMM_AL_QURA_MONTHS[0].year;
export const MAX_HIJRI_YEAR = UMM_AL_QURA_MONTHS[UMM_AL_QURA_MONTHS.length - 1].year;

export function getHijriMonth(year: number, month: number): HijriMonth | null {
  return UMM_AL_QURA_MONTHS.find((entry) => entry.year === year && entry.month === month) ?? null;
}

export function hijriToGregorian(year: number, month: number, day: number): string | null {
  const selectedMonth = getHijriMonth(year, month);
  if (!selectedMonth || !Number.isInteger(day) || day < 1 || day > selectedMonth.days) return null;
  return toGregorianKey(selectedMonth.startEpochDay + day - 1);
}

export function gregorianToHijri(gregorianDate: string): HijriDate | null {
  const targetDay = parseGregorianDate(gregorianDate);
  if (targetDay === null) return null;

  let low = 0;
  let high = UMM_AL_QURA_MONTHS.length - 1;
  let found = -1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    if (UMM_AL_QURA_MONTHS[middle].startEpochDay <= targetDay) {
      found = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  if (found < 0) return null;
  const selectedMonth = UMM_AL_QURA_MONTHS[found];
  const day = targetDay - selectedMonth.startEpochDay + 1;
  if (day < 1 || day > selectedMonth.days) return null;

  return {
    year: selectedMonth.year,
    month: selectedMonth.month,
    day,
    monthName: monthLabel(selectedMonth.month),
    gregorianDate,
  };
}

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function toArabicDigits(value: number | string): string {
  if (getLang() === "en") return String(value);
  return String(value).replace(/[0-9]/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

export function formatHijriDate(date: HijriDate): string {
  return toArabicDigits(date.day) + " " + date.monthName + " " + toArabicDigits(date.year) + (getLang() === "en" ? " AH" : " هـ");
}
