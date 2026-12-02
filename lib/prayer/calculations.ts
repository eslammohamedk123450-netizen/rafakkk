import { getLang } from "../i18n/core";
import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from "adhan";
import type { PrayerId } from "@/lib/app-store";

const PRAYER_NAMES: Record<PrayerId, [string, string]> = {
  fajr: ["الفجر", "Fajr"],
  dhuhr: ["الظهر", "Dhuhr"],
  asr: ["العصر", "Asr"],
  maghrib: ["المغرب", "Maghrib"],
  isha: ["العشاء", "Isha"],
};
// Getters so the label follows the current app language (see docs/ENGLISH.md).
export const PRAYER_LABELS = Object.defineProperties(
  {} as Record<PrayerId, string>,
  Object.fromEntries((Object.keys(PRAYER_NAMES) as PrayerId[]).map((id) => [id, { enumerable: true, get: () => PRAYER_NAMES[id][getLang() === "en" ? 1 : 0] }])),
);

const METHOD_NAMES = [
  { id: "MuslimWorldLeague", ar: "رابطة العالم الإسلامي", en: "Muslim World League" },
  { id: "Egyptian", ar: "الهيئة المصرية العامة للمساحة", en: "Egyptian General Authority of Survey" },
  { id: "Karachi", ar: "جامعة العلوم الإسلامية بكراتشي", en: "University of Islamic Sciences, Karachi" },
  { id: "UmmAlQura", ar: "أم القرى", en: "Umm al-Qura" },
  { id: "NorthAmerica", ar: "إسنا / أمريكا الشمالية", en: "ISNA / North America" },
  { id: "Singapore", ar: "سنغافورة", en: "Singapore" },
] as const;
export const CALCULATION_METHODS = METHOD_NAMES.map((m) => ({ id: m.id, get label() { return getLang() === "en" ? m.en : m.ar; } }));

function getCalculationParameters(method: string, asrSchool: "shafi" | "hanafi") {
  const methods: Record<string, () => ReturnType<typeof CalculationMethod.MuslimWorldLeague>> = {
    MuslimWorldLeague: CalculationMethod.MuslimWorldLeague,
    Egyptian: CalculationMethod.Egyptian,
    Karachi: CalculationMethod.Karachi,
    UmmAlQura: CalculationMethod.UmmAlQura,
    NorthAmerica: CalculationMethod.NorthAmerica,
    Singapore: CalculationMethod.Singapore,
  };
  const parameters = (methods[method] ?? CalculationMethod.Egyptian)();
  parameters.madhab = asrSchool === "hanafi" ? Madhab.Hanafi : Madhab.Shafi;
  return parameters;
}

export type DailyPrayerTimes = Record<PrayerId, Date>;

export function calculatePrayerTimes(
  latitude: number,
  longitude: number,
  date: Date,
  method = "Egyptian",
  asrSchool: "shafi" | "hanafi" = "shafi",
): DailyPrayerTimes {
  const coordinates = new Coordinates(latitude, longitude);
  const times = new PrayerTimes(coordinates, date, getCalculationParameters(method, asrSchool));
  return {
    fajr: times.fajr,
    dhuhr: times.dhuhr,
    asr: times.asr,
    maghrib: times.maghrib,
    isha: times.isha,
  };
}

const clockLocale = () => (getLang() === "en" ? "en-US" : "ar-EG-u-nu-arab");

export function formatPrayerTime(date: Date, timeZone?: string) {
  try {
    return new Intl.DateTimeFormat(clockLocale(), {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      ...(timeZone ? { timeZone } : {}),
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat(clockLocale(), { hour: "numeric", minute: "2-digit", hour12: true }).format(date);
  }
}

export function formatPrayerCountdown(target: Date, now = new Date()) {
  const remainingSeconds = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;
  const digits = new Intl.NumberFormat(getLang() === "en" ? "en-US" : "ar-EG", { minimumIntegerDigits: 2, useGrouping: false });
  return [hours, minutes, seconds].map((value) => digits.format(value)).join(":");
}

export function getNextPrayer(times: DailyPrayerTimes, now = new Date()) {
  const ordered = (Object.keys(PRAYER_LABELS) as PrayerId[]).map((id) => ({
    id,
    name: PRAYER_LABELS[id],
    time: times[id],
  }));
  return ordered.find((item) => item.time.getTime() > now.getTime()) ?? null;
}
