import { Linking, Platform } from "react-native";
import * as Notifications from "expo-notifications";
import type { AdhanSoundId } from "@/lib/app-store";
import { buildPrayerScheduleDays } from "@/lib/prayer/dates";
import type { AppStore } from "@/lib/app-store";
import { exactAlarmsAllowed, scheduleNativeAdhanTest } from "@/lib/adhan-native";
import { adhanChannelId, prepareNotificationChannel, reschedulePrayerNotifications } from "@/lib/notifications";
import { resolveAdhanForScheduling } from "@/lib/adhan-tones";

export const ADHAN_TEST_DELAY_SECONDS = 20;

export type ScheduledAdhanInfo = { count: number; next: Date | null; nextPrayerId: string | null };

function triggerTime(trigger: unknown): number | null {
  const value = trigger as { value?: number; date?: number | string | Date } | null;
  const raw = value?.value ?? value?.date;
  if (raw === undefined || raw === null) return null;
  const time = raw instanceof Date ? raw.getTime() : typeof raw === "string" ? Date.parse(raw) : raw;
  return Number.isFinite(time) ? time : null;
}

/** عدد تنبيهات الأذان المجدولة فعلًا في النظام ووقت أقربها. */
export async function readScheduledAdhan(now = Date.now()): Promise<ScheduledAdhanInfo> {
  if (Platform.OS !== "android") return { count: 0, next: null, nextPrayerId: null };
  const all = await Notifications.getAllScheduledNotificationsAsync();
  let count = 0;
  let next: number | null = null;
  let nextPrayerId: string | null = null;
  for (const item of all) {
    const data = item.content.data as { kind?: string; phase?: string; prayerId?: string } | undefined;
    if (data?.kind !== "suly-prayer" || data.phase !== "time") continue;
    const at = triggerTime(item.trigger);
    if (at === null || at <= now) continue;
    count += 1;
    if (next === null || at < next) { next = at; nextPrayerId = data.prayerId ?? null; }
  }
  return { count, next: next === null ? null : new Date(next), nextPrayerId };
}

/** تنبيه تجريبي بعد ثوانٍ بنفس قناة الأذان المختارة، ليتأكد المستخدم بعد إغلاق التطبيق وقفل الشاشة. */
export async function scheduleAdhanTest(sound: AdhanSoundId, title: string, body: string, loud?: boolean) {
  if (Platform.OS !== "android") return false;
  await prepareNotificationChannel();
  // الصوت المحمّل يُشغَّل من ملفه على الجهاز؛ غير المحمّل يرجع للمؤذن الأول المضمّن.
  const resolved = await resolveAdhanForScheduling(sound);
  if (scheduleNativeAdhanTest(resolved.file, adhanChannelId(resolved.id, loud), title, body, loud !== false, ADHAN_TEST_DELAY_SECONDS, resolved.path)) return true;
  await Notifications.scheduleNotificationAsync({
    content: { title, body, sound: resolved.file, data: { kind: "suly-adhan-test" } },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: ADHAN_TEST_DELAY_SECONDS,
      channelId: adhanChannelId(resolved.id, loud),
    },
  });
  return true;
}

async function openIntent(action: string): Promise<boolean> {
  if (Platform.OS !== "android") return false;
  try {
    await Linking.sendIntent(action);
    return true;
  } catch {
    return false;
  }
}

/** حالة السماح بالمنبهات الدقيقة كما يقرأها النظام الآن؛ null يعني أنها غير معروفة. */
export function readExactAlarmAllowed(): boolean | null {
  if (Platform.OS !== "android") return null;
  return exactAlarmsAllowed();
}

/** شاشة السماح بالمنبهات الدقيقة (أندرويد ١٢ فما فوق). */
export async function openExactAlarmSettings() {
  if (await openIntent("android.settings.REQUEST_SCHEDULE_EXACT_ALARM")) return true;
  return openAppSettings();
}

/** قائمة تطبيقات "تحسين البطارية" ليختار المستخدم رفيق ويضبطه على "غير مقيّد". */
export async function openBatteryOptimizationSettings() {
  if (await openIntent("android.settings.IGNORE_BATTERY_OPTIMIZATION_SETTINGS")) return true;
  return openAppSettings();
}

export async function openAppSettings() {
  try {
    await Linking.openSettings();
    return true;
  } catch {
    return false;
  }
}

export async function openNotificationChannelSettings() {
  if (await openIntent("android.settings.APP_NOTIFICATION_SETTINGS")) return true;
  return openAppSettings();
}

export type ScheduledAlert = { prayerId: string; phase: string; at: Date };

/** كل تنبيهات الصلاة المسجلة فعلًا في النظام مرتبة بالوقت، لعرضها كتشخيص. */
export async function listScheduledPrayerAlerts(now = Date.now()): Promise<ScheduledAlert[]> {
  if (Platform.OS !== "android") return [];
  const all = await Notifications.getAllScheduledNotificationsAsync();
  const out: ScheduledAlert[] = [];
  for (const item of all) {
    const data = item.content.data as { kind?: string; phase?: string; prayerId?: string } | undefined;
    if (data?.kind !== "suly-prayer") continue;
    const at = triggerTime(item.trigger);
    if (at === null || at <= now) continue;
    out.push({ prayerId: data.prayerId ?? "", phase: data.phase ?? "", at: new Date(at) });
  }
  return out.sort((a, b) => a.at.getTime() - b.at.getTime());
}

/** يعيد جدولة تنبيهات الصلاة الآن من الإعدادات الحالية دون انتظار فتح التطبيق. */
export async function rescheduleNow(store: AppStore) {
  const location = store.location;
  const days = location ? buildPrayerScheduleDays(location, store.calculationMethod, store.asrSchool, 8, new Date(), store.prayerOffsets) : [];
  await reschedulePrayerNotifications(
    Boolean(location && store.notificationPrefs.enabled),
    store.notificationPrefs.prayers,
    days,
    store.prayerLogs,
    { beforeMinutes: store.notificationPrefs.beforeMinutes, adhanMode: store.notificationPrefs.adhanMode, adhanSound: store.notificationPrefs.adhanSound, adhanLoud: store.notificationPrefs.adhanLoud },
  );
}
