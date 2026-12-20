// بيانات ودجت الصلاة التالية على شاشة أندرويد الرئيسية. دوال نقية بلا واجهة حتى تُختبر وحدها.
import { calculatePrayerTimes, PRAYER_LABELS, type PrayerOffsets } from "../prayer/calculations";
import { translate, type Lang } from "../i18n/core";
import type { UiKey } from "../i18n/ui-ar";
import type { PrayerId } from "@/lib/app-store";

export type WidgetLocation = { name: string; latitude: number; longitude: number; timeZone?: string };
export type WidgetSettings = {
  location: WidgetLocation | null;
  calculationMethod: string;
  asrSchool: "shafi" | "hanafi";
  prayerOffsets?: PrayerOffsets | null;
};

export type NextPrayerWidgetData =
  | { kind: "needsLocation"; title: string; hint: string }
  | { kind: "ready"; title: string; prayerName: string; timeLabel: string; remaining: string; place: string };

// نسخ صغيرة من دوال التواريخ حتى لا يجرّ الودجت مخزن التطبيق وواجهته إلى المعالج الخلفي.
function dateFromKey(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}
function shiftDateKey(key: string, amount: number) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + amount)).toISOString().slice(0, 10);
}

const ORDER: PrayerId[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

function dateKeyIn(date: Date, timeZone?: string) {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
  }
}

function clock(date: Date, lang: Lang, timeZone?: string) {
  const locale = lang === "ar" ? "ar-EG-u-nu-arab" : "en-US";
  try {
    return new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", hour12: true, ...(timeZone ? { timeZone } : {}) }).format(date);
  } catch {
    return new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", hour12: true }).format(date);
  }
}

function digits(n: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US", { useGrouping: false }).format(n);
}

/** الوقت المتبقي بالدقائق مقرّبًا لأعلى، بصياغة قصيرة تناسب الودجت. */
export function remainingLabel(target: Date, now: Date, lang: Lang): string {
  const minutes = Math.max(1, Math.ceil((target.getTime() - now.getTime()) / 60_000));
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return translate(lang, "widget.remaining.minutes", { m: digits(m, lang) });
  if (m === 0) return translate(lang, "widget.remaining.hours", { h: digits(h, lang) });
  return translate(lang, "widget.remaining.both", { h: digits(h, lang), m: digits(m, lang) });
}

export function prayerName(id: PrayerId, lang: Lang): string {
  return lang === "ar" ? PRAYER_LABELS[id] : translate(lang, `widget.prayer.${id}` as UiKey);
}

export function buildNextPrayerWidgetData(settings: WidgetSettings, now: Date, lang: Lang): NextPrayerWidgetData {
  const title = translate(lang, "widget.title");
  const location = settings.location;
  if (!location) return { kind: "needsLocation", title, hint: translate(lang, "widget.needsLocation") };

  const todayKey = dateKeyIn(now, location.timeZone);
  // اليوم ثم الغد: بعد العشاء تكون الصلاة التالية فجر الغد.
  for (const key of [todayKey, shiftDateKey(todayKey, 1)]) {
    const times = calculatePrayerTimes(location.latitude, location.longitude, dateFromKey(key), settings.calculationMethod, settings.asrSchool, settings.prayerOffsets);
    for (const id of ORDER) {
      if (times[id].getTime() > now.getTime()) {
        return {
          kind: "ready",
          title,
          prayerName: prayerName(id, lang),
          timeLabel: clock(times[id], lang, location.timeZone),
          remaining: remainingLabel(times[id], now, lang),
          place: location.name,
        };
      }
    }
  }
  return { kind: "needsLocation", title, hint: translate(lang, "widget.needsLocation") };
}
