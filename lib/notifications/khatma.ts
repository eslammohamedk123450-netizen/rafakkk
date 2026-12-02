import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { localDateKey, type AppStore } from "@/lib/app-store";
import { khatmaStatus } from "@/lib/quran/khatma-plan";
import { shiftDateKey } from "@/lib/prayer/dates";
import { localDateTimeToUtc } from "@/lib/time-zones";

/** يجدول تذكير ورد الختمة اليومي لثمانية أيام قادمة ضمن مدة الخطة، على الهاتف فقط. */
export async function rescheduleKhatmaNotifications(store: AppStore) {
  if (Platform.OS === "web") return;
  const existing = await Notifications.getAllScheduledNotificationsAsync();
  const previous = existing.filter((item) => item.content.data?.kind === "suly-khatma");
  await Promise.all(previous.map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)));
  const plan = store.khatmaPlan;
  if (!plan || !plan.reminderEnabled) return;
  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) return;

  const timeZone = store.location?.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const now = Date.now();
  const today = localDateKey(new Date(now), timeZone);
  const status = khatmaStatus(plan, today, store.quranReader.pagesReadByDate);
  if (status.completed) return;
  const lastPlanDay = shiftDateKey(plan.startDate, plan.days - 1);
  const jobs: Promise<string>[] = [];
  for (let offset = 0; offset < 8; offset++) {
    const key = shiftDateKey(today, offset);
    if (key > lastPlanDay) break;
    const at = localDateTimeToUtc(key, plan.reminderTime, timeZone, now);
    if (!at || at.getTime() <= now) continue;
    jobs.push(Notifications.scheduleNotificationAsync({
      content: {
        title: "ورد الختمة",
        body: "حان وقت وردك اليومي من القرآن في خطة الختم.",
        data: { kind: "suly-khatma" },
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, ...(Platform.OS === "android" ? { channelId: "suly-prayer" } : {}) },
    }));
  }
  await Promise.all(jobs);
}
