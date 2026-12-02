import type { AppStore, PrayerId } from "@/lib/app-store";

const PRAYERS: PrayerId[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

/** التنبيه قبل الصلاة بعدد الدقائق الافتراضي. */
export const AUTO_BEFORE_MINUTES = 15;

/** كل التنبيهات مطفأة افتراضيًا، فهذه الدالة تشغّل أذان الصلوات الخمس معًا مع إبقاء ما ضبطه المستخدم. */
export function enableAllPrayerAlerts(current: AppStore): AppStore {
  const prayers = Object.fromEntries(
    PRAYERS.map((id) => [id, { ...current.notificationPrefs.prayers[id], enabled: true, atTime: true }]),
  ) as AppStore["notificationPrefs"]["prayers"];
  return {
    ...current,
    notificationPrefsVersion: 2,
    notificationPrefs: {
      ...current.notificationPrefs,
      enabled: true,
      adhanMode: current.notificationPrefs.adhanMode ?? "adhan",
      adhanSound: current.notificationPrefs.adhanSound ?? "adhan_1",
      beforeMinutes: current.notificationPrefs.beforeMinutes ?? AUTO_BEFORE_MINUTES,
      prayers,
    },
  };
}

/** هل لم يضبط المستخدم أي تنبيه صلاة بعد؟ */
export function prayerAlertsNeverConfigured(prefs: AppStore["notificationPrefs"]): boolean {
  return !prefs.enabled && PRAYERS.every((id) => !prefs.prayers[id]?.enabled);
}

export function enabledPrayerCount(prefs: AppStore["notificationPrefs"]): number {
  return PRAYERS.filter((id) => prefs.prayers[id]?.enabled).length;
}

/**
 * الوضع الافتراضي تلقائي: من لم يضبط أي تنبيه بنفسه (الإصدار أقل من ٢ ولا شيء مفعّل) تُفعَّل له الصلوات الخمس:
 * تنبيه قبل الصلاة بخمس عشرة دقيقة والأذان في وقتها. أي اختيار صريح (تشغيل أو إيقاف) يرفع الإصدار إلى ٢ فيبقى كما هو.
 */
export function applyAutomaticPrayerAlerts(current: AppStore): AppStore {
  if (current.notificationPrefsVersion >= 2) return current;
  if (!prayerAlertsNeverConfigured(current.notificationPrefs)) return current;
  return enableAllPrayerAlerts(current);
}
