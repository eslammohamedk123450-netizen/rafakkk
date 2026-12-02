import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { localDateKey, type AppStore } from "@/lib/app-store";
import { reminderPlan } from "@/lib/fasting/plan";
import { getLang, translate } from "@/lib/i18n/core";
import { localDateTimeToUtc } from "@/lib/time-zones";

// تذكير مساء اليوم السابق للصيام المستحب. كل الجدولة محلية على الجهاز وتعمل بلا إنترنت.
export async function rescheduleFastingNotifications(store: AppStore) {
  if (Platform.OS === "web") return;
  const existing = await Notifications.getAllScheduledNotificationsAsync();
  const previous = existing.filter((item) => item.content.data?.kind === "suly-fasting");
  await Promise.all(previous.map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)));
  if (!store.fasting?.reminders.enabled) return;
  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) return;

  const timeZone = store.location?.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const now = Date.now();
  const today = localDateKey(new Date(now), timeZone);
  const lang = getLang();
  const jobs: Promise<string>[] = [];
  for (const item of reminderPlan(store.fasting, today)) {
    const at = localDateTimeToUtc(item.remindOn, store.fasting.reminders.time, timeZone, now);
    if (!at || at.getTime() <= now) continue;
    const kinds = item.kinds.map((k) => translate(lang, ("fasting.kind." + k) as "fasting.kind.monThu")).join(translate(lang, "fasting.notif.join"));
    jobs.push(Notifications.scheduleNotificationAsync({
      content: {
        title: translate(lang, "fasting.notif.title"),
        body: translate(lang, "fasting.notif.body", { kinds }),
        data: { kind: "suly-fasting" },
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, ...(Platform.OS === "android" ? { channelId: "suly-prayer" } : {}) },
    }));
  }
  await Promise.all(jobs);
}
