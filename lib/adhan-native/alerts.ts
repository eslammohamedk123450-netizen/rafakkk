import type { PlannedAlert } from "../notifications/plan";

export type NativeLabels = {
  ended: string;
  stop: string;
  stopRemind: string;
  log: string;
  replay: string;
  remind: string;
};

export const NATIVE_REMIND_MINUTES = 5;
/** الحد الأدنى لصوت المنبّه عند تشغيل الأذان العالي (نسبة من الأقصى). */
export const NATIVE_LOUD_VOLUME_PERCENT = 70;

/** الأذانات التي تتولاها الخدمة الأصلية: تنبيهات وقت الصلاة التي لها صوت فقط. */
export function isNativeAdhan(alert: PlannedAlert) {
  return alert.phase === "time" && alert.sound !== false;
}

export function nativeAlertId(alert: Pick<PlannedAlert, "dateKey" | "prayerId">) {
  return `${alert.dateKey}-${alert.prayerId}`;
}

export function toNativeAlerts(planned: PlannedAlert[], labels: NativeLabels, loud: boolean, now: number) {
  return planned
    .filter((alert) => isNativeAdhan(alert) && alert.at.getTime() > now)
    .map((alert) => ({
      id: nativeAlertId(alert),
      atMillis: alert.at.getTime(),
      prayerId: alert.prayerId,
      dateKey: alert.dateKey,
      title: alert.title,
      body: alert.body,
      endedBody: labels.ended,
      sound: alert.sound as string,
      soundPath: alert.soundPath ?? "",
      fallbackChannelId: alert.channelId,
      volumePercent: loud ? NATIVE_LOUD_VOLUME_PERCENT : 0,
      remindMinutes: NATIVE_REMIND_MINUTES,
      labelStop: labels.stop,
      labelStopRemind: labels.stopRemind,
      labelLog: labels.log,
      labelReplay: labels.replay,
      labelRemind: labels.remind,
    }));
}

export type PendingNativeLog = { prayerId: string; dateKey: string };

/** يقرأ سجلات «تسجيل الصلاة» المحفوظة من الإشعار ويتجاهل أي بيانات غير سليمة. */
export function parsePendingLogs(raw: string): PendingNativeLog[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const ids = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
    return parsed.filter((item) => item && ids.includes(item.prayerId) && /^\d{4}-\d{2}-\d{2}$/.test(item.dateKey))
      .map((item) => ({ prayerId: String(item.prayerId), dateKey: String(item.dateKey) }));
  } catch {
    return [];
  }
}
