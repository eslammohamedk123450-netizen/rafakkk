import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import type { AdhanSoundId, PrayerId } from "@/lib/app-store";
import type { DailyPrayerTimes } from "@/lib/prayer/calculations";
import { cancelNativeAdhans, scheduleNativeAdhans } from "@/lib/adhan-native";
import { resolveAdhanForScheduling } from "@/lib/adhan-tones";
import { PRAYER_LABELS } from "@/lib/prayer/calculations";
import { ADHAN_CHANNEL_IDS, ADHAN_LOUD_CHANNEL_IDS, ADHAN_SOUND_FILES, PRAYER_BEFORE_CHANNEL_IDS, PRAYER_BEFORE_SOUND_FILES, adhanChannelFor, planPrayerAlerts } from "@/lib/notifications/plan";

export type PrayerNotificationPrefs = Record<PrayerId, {
  enabled: boolean;
  atTime: boolean;
  beforeMinutes: number;
  followupMinutes: number;
  silent: boolean;
}>;

export type PrayerNotificationGlobalPrefs = {
  beforeMinutes?: number;
  adhanMode?: "adhan" | "silent";
  adhanSound?: AdhanSoundId;
  /** الأذان العالي (مجرى المنبّه). الافتراضي: مفعّل. */
  adhanLoud?: boolean;
};

export function adhanChannelId(sound: AdhanSoundId, loud?: boolean) {
  return adhanChannelFor(sound, loud);
}

export function adhanSoundFile(sound: AdhanSoundId) {
  return ADHAN_SOUND_FILES[sound];
}

export async function prepareNotificationChannel() {
  if (Platform.OS !== "android") return;
  await Promise.all([
    Notifications.setNotificationChannelAsync("suly-prayer", {
      name: "تذكيرات الصلاة",
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 180, 120, 180],
      sound: "default",
    }),
    Notifications.setNotificationChannelAsync("suly-prayer-silent", {
      name: "تذكيرات الصلاة الصامتة",
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [],
      sound: null,
    }),
    Notifications.setNotificationChannelAsync("suly-prayer-before", {
      name: "التنبيه قبل الصلاة",
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 180, 120, 180],
      sound: "default",
    }),
    ...(Object.keys(PRAYER_BEFORE_CHANNEL_IDS) as PrayerId[]).map((id) =>
      Notifications.setNotificationChannelAsync(PRAYER_BEFORE_CHANNEL_IDS[id], {
        name: "التنبيه قبل الصلاة: " + PRAYER_LABELS[id],
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 180, 120, 180],
        sound: PRAYER_BEFORE_SOUND_FILES[id],
      }),
    ),
    ...(["adhan_1", "adhan_2", "adhan_3"] as const).map((id, index) =>
      Notifications.setNotificationChannelAsync(ADHAN_LOUD_CHANNEL_IDS[id], {
        name: ["الأذان العالي - المؤذن الأول", "الأذان العالي - المؤذن الثاني", "الأذان العالي - المؤذن الثالث"][index],
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 300, 150, 300],
        // قناة الإشعار لا تقبل ملفًا محمّلًا على الجهاز، فصوتها دائمًا المؤذن الأول المضمّن؛
        // الأصوات المحمّلة يشغّلها المسار الأصلي من ملفها مباشرة.
        sound: ADHAN_SOUND_FILES.adhan_1,
        audioAttributes: {
          usage: Notifications.AndroidAudioUsage.ALARM,
          contentType: Notifications.AndroidAudioContentType.MUSIC,
        },
        enableVibrate: true,
        lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      }),
    ),
    ...(["adhan_1", "adhan_2", "adhan_3"] as const).map((id, index) =>
      Notifications.setNotificationChannelAsync(ADHAN_CHANNEL_IDS[id], {
        name: ["الأذان - المؤذن الأول", "الأذان - المؤذن الثاني", "الأذان - المؤذن الثالث"][index],
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 180, 120, 180],
        sound: ADHAN_SOUND_FILES.adhan_1,
      }),
    ),
  ]);
}

export async function requestNotificationPermission() {
  if (Platform.OS === "web") return false;
  await prepareNotificationChannel();
  const existing = await Notifications.getPermissionsAsync();
  if (existing.granted) return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

export async function reschedulePrayerNotifications(
  enabled: boolean,
  preferences: PrayerNotificationPrefs,
  days: { date: Date; dateKey: string; times: DailyPrayerTimes }[],
  prayerLogs: Record<string, Partial<Record<PrayerId, "completed" | "noted">>> = {},
  globalPreferences: PrayerNotificationGlobalPrefs = {},
) {
  if (Platform.OS === "web") return;
  const existing = await Notifications.getAllScheduledNotificationsAsync();
  const appReminders = existing.filter((item) => item.content.data?.kind === "suly-prayer");
  await Promise.all(appReminders.map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)));
  if (!enabled) { cancelNativeAdhans(); return; }

  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) { cancelNativeAdhans(); return; }

  await prepareNotificationChannel();
  // الصوت الفعلي للجدولة: المختار إن كان مضمّنًا أو محمّلًا على الجهاز، وإلا الافتراضي.
  const adhan = await resolveAdhanForScheduling(globalPreferences.adhanSound ?? "adhan_1");
  const planned = planPrayerAlerts(days, preferences, { ...globalPreferences, adhanSound: adhan.id }, prayerLogs, Date.now());
  if (adhan.path) {
    for (const alert of planned) {
      if (alert.phase === "time" && alert.sound !== false) alert.soundPath = adhan.path;
    }
  }
  // الأذان في وقته تتولاه الخدمة الأصلية إن وُجدت (يكتمل ولا يتوقف بسحب الستارة)، وإلا يبقى إشعار القناة.
  const handledNatively = scheduleNativeAdhans(planned, globalPreferences.adhanLoud !== false);
  const schedules: Promise<string>[] = planned.filter((alert) => !handledNatively.has(alert)).map((alert) => Notifications.scheduleNotificationAsync({
    content: {
      title: alert.title,
      body: alert.body,
      sound: alert.sound,
      data: { kind: "suly-prayer", prayerId: alert.prayerId, dateKey: alert.dateKey, phase: alert.phase },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: alert.at,
      ...(Platform.OS === "android" ? { channelId: alert.channelId } : {}),
    },
  }));
  await Promise.all(schedules);
}
