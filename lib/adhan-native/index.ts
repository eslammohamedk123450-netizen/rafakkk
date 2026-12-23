import { Platform } from "react-native";
import { requireOptionalNativeModule } from "expo-modules-core";
import { t } from "@/lib/i18n";
import type { PlannedAlert } from "@/lib/notifications/plan";
import { NATIVE_LOUD_VOLUME_PERCENT, NATIVE_REMIND_MINUTES, nativeAlertId, parsePendingLogs, toNativeAlerts, type NativeLabels, type PendingNativeLog } from "./alerts";

type SulyAdhanNative = {
  canScheduleExact(): boolean;
  scheduleAll(json: string): number;
  scheduleOne(json: string): void;
  cancelAll(): void;
  consumePendingLogs(): string;
  previewSound(sound: string, path: string): boolean;
  stopPreview(): void;
  isPreviewPlaying(sound: string): boolean;
};

/** الوحدة الأصلية غير موجودة على الويب ولا في نسخة قديمة؛ عندها يستمر المسار العادي بقنوات الإشعارات. */
function native(): SulyAdhanNative | null {
  if (Platform.OS !== "android") return null;
  try {
    return requireOptionalNativeModule<SulyAdhanNative>("SulyAdhan");
  } catch {
    return null;
  }
}

export function adhanNativeAvailable() {
  return native() !== null;
}

/**
 * هل يسمح النظام بالمنبهات الدقيقة؟ null يعني أن الحالة غير معروفة (الوحدة الأصلية غير موجودة).
 * بدون هذا الإذن يقع النظام على منبه غير دقيق، فيتأخر الأذان دقائق.
 */
export function exactAlarmsAllowed(): boolean | null {
  const mod = native();
  if (!mod) return null;
  try {
    return mod.canScheduleExact();
  } catch {
    return null;
  }
}

function labels(): NativeLabels {
  return {
    ended: t("adhanNative.ended"),
    stop: t("adhanNative.stop"),
    stopRemind: t("adhanNative.stopRemind"),
    log: t("adhanNative.log"),
    replay: t("adhanNative.replay"),
    remind: t("adhanNative.remind", { n: String(NATIVE_REMIND_MINUTES) }),
  };
}

/** يجدول الأذانات عبر الخدمة الأصلية. يعيد مفاتيح ما تولّته الخدمة؛ فارغة إن لم تتوفر أو فشلت. */
export function scheduleNativeAdhans(planned: PlannedAlert[], loud: boolean): Set<PlannedAlert> {
  const mod = native();
  const handled = new Set<PlannedAlert>();
  if (!mod) return handled;
  try {
    const items = toNativeAlerts(planned, labels(), loud, Date.now());
    mod.scheduleAll(JSON.stringify(items));
    const ids = new Set(items.map((item) => item.id));
    for (const alert of planned) {
      if (ids.has(nativeAlertId(alert)) && alert.phase === "time") handled.add(alert);
    }
  } catch {
    handled.clear();
  }
  return handled;
}

export function cancelNativeAdhans() {
  try { native()?.cancelAll(); } catch { /* لا شيء */ }
}

/** تجربة الأذان عبر الخدمة الأصلية بعد ثوانٍ. يعيد false إن لم تتوفر. */
export function scheduleNativeAdhanTest(sound: string, channelId: string, title: string, body: string, loud: boolean, seconds: number, soundPath?: string | null) {
  const mod = native();
  if (!mod) return false;
  try {
    const l = labels();
    mod.scheduleOne(JSON.stringify({
      id: `test-${Date.now()}`,
      atMillis: Date.now() + seconds * 1000,
      prayerId: "",
      dateKey: "",
      title,
      body,
      endedBody: l.ended,
      sound,
      soundPath: soundPath ?? "",
      fallbackChannelId: channelId,
      volumePercent: loud ? NATIVE_LOUD_VOLUME_PERCENT : 0,
      remindMinutes: NATIVE_REMIND_MINUTES,
      labelStop: l.stop,
      labelStopRemind: l.stopRemind,
      labelLog: l.log,
      labelReplay: l.replay,
      labelRemind: l.remind,
    }));
    return true;
  } catch {
    return false;
  }
}

export function consumeNativePrayerLogs(): PendingNativeLog[] {
  try {
    const mod = native();
    return mod ? parsePendingLogs(mod.consumePendingLogs()) : [];
  } catch {
    return [];
  }
}

/**
 * معاينة صوت الأذان داخل الشاشة. تعمل من المورد المضمّن في الحزمة (بلا نسخة ثانية من
 * الملف) أو من ملف محمّل على الجهاز. تعيد false إن لم تتوفر الوحدة الأصلية (الويب).
 */
export function previewAdhanSound(sound: string, path?: string | null): boolean {
  const mod = native();
  if (!mod) return false;
  try {
    return mod.previewSound(sound, path ?? "");
  } catch {
    return false;
  }
}

export function stopAdhanPreview() {
  const mod = native();
  if (!mod) return;
  try {
    mod.stopPreview();
  } catch {
    // لا شيء: المعاينة ليست حالة حرجة.
  }
}

export function isAdhanPreviewPlaying(sound: string): boolean {
  const mod = native();
  if (!mod) return false;
  try {
    return mod.isPreviewPlaying(sound);
  } catch {
    return false;
  }
}
