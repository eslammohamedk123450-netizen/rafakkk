import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { localDateKey, type AppStore } from "@/lib/app-store";
import { DAILY_ADHKAR_GOALS } from "@/lib/adhkar/counter";
import { planAdhkarReminders, sanitizeAdhkarReminders } from "@/lib/adhkar/reminders";
import { getLang, translate } from "@/lib/i18n/core";
import { localDateTimeToUtc } from "@/lib/time-zones";
import { addDays } from "@/lib/fasting/plan";

// تذكير محلي بالكامل لأهداف عدّاد الأذكار اليومية؛ يعمل بلا خوادم وبلا إنترنت.
// يُعاد الجدولة مع كل تغيير في العدّادات، فتتوقف تذكيرات اليوم عند إتمام الأهداف.
export async function rescheduleAdhkarNotifications(store: AppStore) {
  if (Platform.OS === "web") return;
  const existing = await Notifications.getAllScheduledNotificationsAsync();
  const previous = existing.filter((item) => item.content.data?.kind === "suly-adhkar");
  await Promise.all(previous.map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)));

  const prefs = sanitizeAdhkarReminders(store.adhkarReminders);
  if (!prefs.enabled) return;
  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) return;

  const timeZone = store.location?.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const now = Date.now();
  const today = localDateKey(new Date(now), timeZone);
  const lang = getLang();
  const goals = DAILY_ADHKAR_GOALS.map((g) => ({ id: g.id, target: g.target }));
  const plan = planAdhkarReminders({
    prefs,
    goals,
    countsToday: store.dhikrCounts[today] ?? {},
    todayKey: today,
    tomorrowKey: addDays(today, 1),
  });

  const jobs: Promise<string>[] = [];
  for (const item of plan) {
    const at = localDateTimeToUtc(item.dateKey, item.time, timeZone, now);
    if (!at || at.getTime() <= now) continue;
    jobs.push(Notifications.scheduleNotificationAsync({
      content: {
        title: translate(lang, "adhkar.notif.title"),
        body: translate(lang, "adhkar.notif.body", { n: item.undone }),
        data: { kind: "suly-adhkar" },
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, ...(Platform.OS === "android" ? { channelId: "suly-prayer" } : {}) },
    }));
  }
  await Promise.all(jobs);
}
