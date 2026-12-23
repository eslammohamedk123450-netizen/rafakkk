import type { AdhanSoundId, PrayerId } from "../app-store";
import { PRAYER_LABELS, type DailyPrayerTimes } from "../prayer/calculations";
import type { PrayerNotificationGlobalPrefs, PrayerNotificationPrefs } from "./index";

/** هامش مقدّم صغير على منبّه وقت الصلاة: يضمن إنه ما يطلعش متأخر أبدًا، ويجوز يسبق بثواني. */
export const ADHAN_LEAD_MS = 12_000;

export const ADHAN_SOUND_FILES: Record<AdhanSoundId, string> = {
  adhan_1: "adhan_1.mp3",
  adhan_2: "adhan_2.m4a",
  adhan_3: "adhan_3.mp3",
};

export const ADHAN_CHANNEL_IDS: Record<AdhanSoundId, string> = {
  adhan_1: "suly-adhan-1",
  adhan_2: "suly-adhan-2",
  adhan_3: "suly-adhan-3",
};

/** قنوات الأذان العالي: تستخدم مجرى صوت المنبّه (يعلو على مجرى الإشعارات ويعمل في الوضع الصامت). */
export const ADHAN_LOUD_CHANNEL_IDS: Record<AdhanSoundId, string> = {
  adhan_1: "suly-adhan-alarm-1",
  adhan_2: "suly-adhan-alarm-2",
  adhan_3: "suly-adhan-alarm-3",
};

export function adhanChannelFor(sound: AdhanSoundId, loud: boolean | undefined) {
  return loud === false ? ADHAN_CHANNEL_IDS[sound] : ADHAN_LOUD_CHANNEL_IDS[sound];
}

/** صوت «اقتربت صلاة X» لكل صلاة. أندرويد يربط الصوت بالقناة، لذا لكل صلاة قناة خاصة بها. */
export const PRAYER_BEFORE_SOUND_FILES: Record<PrayerId, string> = {
  fajr: "prayer_before_fajr.mp3",
  dhuhr: "prayer_before_dhuhr.mp3",
  asr: "prayer_before_asr.mp3",
  maghrib: "prayer_before_maghrib.mp3",
  isha: "prayer_before_isha.mp3",
};

export const PRAYER_BEFORE_CHANNEL_IDS: Record<PrayerId, string> = {
  fajr: "suly-prayer-before-fajr",
  dhuhr: "suly-prayer-before-dhuhr",
  asr: "suly-prayer-before-asr",
  maghrib: "suly-prayer-before-maghrib",
  isha: "suly-prayer-before-isha",
};

export type PlannedAlert = {
  prayerId: PrayerId;
  dateKey: string;
  phase: "time" | "before" | "followup";
  at: Date;
  title: string;
  body: string;
  channelId: string;
  sound: string | false;
  /** مسار ملف محمّل على الجهاز (لأصوات الأذان غير المضمّنة)؛ فارغ للأصوات المضمّنة. */
  soundPath?: string | null;
};

/**
 * يحدد تنبيهات الصلاة المطلوبة: الأذان في وقت الصلاة تمامًا، والتنبيه قبلها بعدد الدقائق المحدد تمامًا.
 * نص التنبيه قبل الصلاة لا يحمل أي رقم عدّ تنازلي، لأن التنبيه قد يصل متأخرًا إن لم يُسمح بالمنبهات الدقيقة،
 * وعندها يصير الرقم المكتوب خاطئًا.
 */
export function planPrayerAlerts(
  days: { dateKey: string; times: DailyPrayerTimes }[],
  preferences: PrayerNotificationPrefs,
  globalPreferences: PrayerNotificationGlobalPrefs,
  prayerLogs: Record<string, Partial<Record<PrayerId, "completed" | "noted">>>,
  now: number,
): PlannedAlert[] {
  const out: PlannedAlert[] = [];
  for (const day of days) {
    for (const prayerId of Object.keys(PRAYER_LABELS) as PrayerId[]) {
      const prefs = preferences[prayerId];
      if (!prefs?.enabled) continue;
      const prayerTime = day.times[prayerId];
      const label = PRAYER_LABELS[prayerId];
      const beforeMinutes = globalPreferences.beforeMinutes ?? prefs.beforeMinutes;
      const silentAtTime = globalPreferences.adhanMode === "silent"
        ? true
        : globalPreferences.adhanMode === "adhan"
          ? false
          : prefs.silent;
      const selectedSound = globalPreferences.adhanSound ?? "adhan_1";
      const base = { prayerId, dateKey: day.dateKey };
      const alerts: PlannedAlert[] = [];
      if (prefs.atTime) {
        alerts.push({
          ...base, phase: "time", at: new Date(prayerTime.getTime() - ADHAN_LEAD_MS),
          title: `دخل وقت صلاة ${label}`,
          body: "خذ لحظة هادئة، وسجّل صلاتك حين ترغب.",
          channelId: silentAtTime ? "suly-prayer-silent" : adhanChannelFor(selectedSound, globalPreferences.adhanLoud),
          sound: silentAtTime ? false : ADHAN_SOUND_FILES[selectedSound],
        });
      }
      if (beforeMinutes > 0) {
        alerts.push({
          ...base, phase: "before", at: new Date(prayerTime.getTime() - beforeMinutes * 60_000),
          title: `اقتربت صلاة ${label}`,
          body: "اقترب وقت الأذان، استعد للصلاة.",
          channelId: PRAYER_BEFORE_CHANNEL_IDS[prayerId],
          sound: PRAYER_BEFORE_SOUND_FILES[prayerId],
        });
      }
      if (prefs.followupMinutes > 0 && prayerLogs[day.dateKey]?.[prayerId] !== "completed") {
        alerts.push({
          ...base, phase: "followup", at: new Date(prayerTime.getTime() + prefs.followupMinutes * 60_000),
          title: `تذكير اختياري بشأن صلاة ${label}`,
          body: "إن كنت قد صليت، يمكنك تسجيلها؛ وإن لم يكن التنبيه مناسبًا فتجاهله.",
          channelId: prefs.silent ? "suly-prayer-silent" : "suly-prayer",
          sound: prefs.silent ? false : "default",
        });
      }
      for (const alert of alerts) if (alert.at.getTime() > now) out.push(alert);
    }
  }
  return out;
}
