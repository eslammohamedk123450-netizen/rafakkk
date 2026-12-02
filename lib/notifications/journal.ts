import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { localDateKey, type AppStore } from "@/lib/app-store";
import { reminderDates } from "@/lib/journal/journal";
import { localDateTimeToUtc } from "@/lib/time-zones";
import { translate } from "@/lib/i18n/core";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LANGUAGE_KEY } from "@/lib/i18n/core";

/** يجدول تذكيرًا أسبوعيًا بمراجعة دفتر الشكر والدعاء لأربعة أسابيع قادمة، على الهاتف فقط. نص التنبيه عام ولا يتضمن شيئًا مما كتبه المستخدم. */
export async function rescheduleJournalNotifications(store: AppStore) {
  if (Platform.OS === "web") return;
  const existing = await Notifications.getAllScheduledNotificationsAsync();
  const previous = existing.filter((item) => item.content.data?.kind === "suly-journal");
  await Promise.all(previous.map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)));
  const reminder = store.journal.reminder;
  if (!reminder.enabled) return;
  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) return;

  const language = await AsyncStorage.getItem(LANGUAGE_KEY).catch(() => null);
  const lang = language === "en" ? "en" : "ar";
  const timeZone = store.location?.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const now = Date.now();
  const today = localDateKey(new Date(now), timeZone);
  const jobs: Promise<string>[] = [];
  for (const key of reminderDates(today, reminder.weekday, 4)) {
    const at = localDateTimeToUtc(key, reminder.time, timeZone, now);
    if (!at || at.getTime() <= now) continue;
    jobs.push(Notifications.scheduleNotificationAsync({
      content: { title: translate(lang, "journal.notify.title"), body: translate(lang, "journal.notify.body"), data: { kind: "suly-journal" } },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, ...(Platform.OS === "android" ? { channelId: "suly-prayer" } : {}) },
    }));
  }
  await Promise.all(jobs);
}
