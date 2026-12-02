import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import type { AdhanSoundId, PrayerId } from "@/lib/app-store";
import { PRAYER_LABELS, type DailyPrayerTimes } from "@/lib/prayer/calculations";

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
};

const ADHAN_SOUND_FILES: Record<AdhanSoundId, string> = {
  adhan_1: "adhan_1.mp3",
  adhan_2: "adhan_2.m4a",
  adhan_3: "adhan_3.mp3",
};

const ADHAN_CHANNEL_IDS: Record<AdhanSoundId, string> = {
  adhan_1: "suly-adhan-1",
  adhan_2: "suly-adhan-2",
  adhan_3: "suly-adhan-3",
};

export function adhanChannelId(sound: AdhanSoundId) {
  return ADHAN_CHANNEL_IDS[sound];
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
    ...(["adhan_1", "adhan_2", "adhan_3"] as const).map((id, index) =>
      Notifications.setNotificationChannelAsync(ADHAN_CHANNEL_IDS[id], {
        name: ["الأذان - المؤذن الأول", "الأذان - المؤذن الثاني", "الأذان - المؤذن الثالث"][index],
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 180, 120, 180],
        sound: ADHAN_SOUND_FILES[id],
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
  if (!enabled) return;

  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) return;

  await prepareNotificationChannel();
  const now = Date.now();
  const schedules: Promise<string>[] = [];
  for (const day of days) {
    for (const prayerId of Object.keys(PRAYER_LABELS) as PrayerId[]) {
      const prefs = preferences[prayerId];
      if (!prefs?.enabled) continue;
      const prayerTime = day.times[prayerId];
      const beforeMinutes = globalPreferences.beforeMinutes ?? prefs.beforeMinutes;
      const silentAtTime = globalPreferences.adhanMode === "silent"
        ? true
        : globalPreferences.adhanMode === "adhan"
          ? false
          : prefs.silent;
      const selectedSound = globalPreferences.adhanSound ?? "adhan_1";
      const alerts: { at: Date; suffix: string; phase: "time" | "before" | "followup" }[] = [];
      if (prefs.atTime) alerts.push({ at: prayerTime, suffix: "دخل وقت", phase: "time" });
      if (beforeMinutes > 0) {
        alerts.push({ at: new Date(prayerTime.getTime() - beforeMinutes * 60_000), suffix: "اقتربت", phase: "before" });
      }
      if (prefs.followupMinutes > 0 && prayerLogs[day.dateKey]?.[prayerId] !== "completed") {
        alerts.push({ at: new Date(prayerTime.getTime() + prefs.followupMinutes * 60_000), suffix: "تذكير اختياري بشأن", phase: "followup" });
      }
      for (const alert of alerts) {
        if (alert.at.getTime() <= now) continue;
        const isBefore = alert.phase === "before";
        const isAtTime = alert.phase === "time";
        const channelId = isBefore
          ? "suly-prayer-before"
          : isAtTime
            ? silentAtTime ? "suly-prayer-silent" : ADHAN_CHANNEL_IDS[selectedSound]
            : prefs.silent ? "suly-prayer-silent" : "suly-prayer";
        const sound = isBefore
          ? "default"
          : isAtTime
            ? silentAtTime ? false : ADHAN_SOUND_FILES[selectedSound]
            : prefs.silent ? false : "default";
        schedules.push(Notifications.scheduleNotificationAsync({
          content: {
            title: `${alert.suffix} صلاة ${PRAYER_LABELS[prayerId]}`,
            body: alert.phase === "before" ? `باقي نحو ${beforeMinutes.toLocaleString("ar-EG")} دقيقة على الأذان، استعد لها بهدوء.` : alert.phase === "followup" ? "إن كنت قد صليت، يمكنك تسجيلها؛ وإن لم يكن التنبيه مناسبًا فتجاهله." : "خذ لحظة هادئة، وسجّل صلاتك حين ترغب.",
            sound,
            data: { kind: "suly-prayer", prayerId, dateKey: day.dateKey, phase: alert.phase },
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: alert.at,
            ...(Platform.OS === "android" ? { channelId } : {}),
          },
        }));
      }
    }
  }
  await Promise.all(schedules);
}
