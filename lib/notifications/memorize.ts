import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { localDateKey, type AppStore } from "@/lib/app-store";
import { addDays, dueCountOn, reminderTimes } from "@/lib/memorize/plan";
import { localDateTimeToUtc } from "@/lib/time-zones";

export async function rescheduleMemorizeNotifications(store: AppStore) {
  if (Platform.OS === "web") return;
  const existing = await Notifications.getAllScheduledNotificationsAsync();
  const previous = existing.filter((item) => item.content.data?.kind === "suly-memorize");
  await Promise.all(previous.map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)));
  const memorize = store.memorize;
  if (!memorize?.reminders.enabled) return;
  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) return;

  const times = reminderTimes(memorize.reminders);
  if (!times.length) return;
  const timeZone = store.location?.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const now = Date.now();
  const today = localDateKey(new Date(now), timeZone);
  const jobs: Promise<string>[] = [];
  for (let offset = 0; offset < 8; offset++) {
    const key = addDays(today, offset);
    const count = dueCountOn(memorize, key, today);
    if (count === 0) continue;
    for (const clock of times) {
      const at = localDateTimeToUtc(key, clock, timeZone, now);
      if (!at || at.getTime() <= now) continue;
      jobs.push(Notifications.scheduleNotificationAsync({
        content: {
          title: "وقت المراجعة",
          body: count === 1 ? "عندك مادة واحدة للمراجعة في خطة الحفظ." : `عندك ${count.toLocaleString("ar-EG")} مواد للمراجعة في خطة الحفظ.`,
          data: { kind: "suly-memorize" },
        },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, ...(Platform.OS === "android" ? { channelId: "suly-prayer" } : {}) },
      }));
    }
  }
  await Promise.all(jobs);
}
