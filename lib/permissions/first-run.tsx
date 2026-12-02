import { useEffect, useRef } from "react";
import { Platform } from "react-native";
import { useRootNavigationState, useRouter, type Href } from "expo-router";
import { requestNotificationPermission } from "@/lib/notifications";
import { rescheduleNow } from "@/lib/notifications/adhan-guarantee";
import { useAppStore } from "@/lib/app-store";
import { applyAutomaticPrayerAlerts } from "@/lib/notifications/enable-all";
import { readGuideAck, shouldShowGuideOnLaunch } from "@/lib/permissions/guide";

/** يفتح دليل الأذونات مرة واحدة في أول تشغيل، ويشغّل أذان الصلوات الخمس مرة واحدة إن كان الإذن ممنوحًا ولم يضبط المستخدم شيئًا. */
export function FirstRunPermissionsGate() {
  const router = useRouter();
  const { store, hydrated, updateStore } = useAppStore();
  const navReady = Boolean(useRootNavigationState()?.key);
  const guideDone = useRef(false);
  const storeRef = useRef(store);
  storeRef.current = store;
  const autoDone = useRef(false);

  useEffect(() => {
    if (!navReady || guideDone.current || Platform.OS === "web") return;
    guideDone.current = true;
    void readGuideAck().then((ack) => {
      if (!shouldShowGuideOnLaunch(ack, Platform.OS)) return;
      router.push("/permissions" as Href);
      // أول لحظة طبيعية لطلب إذن الإشعارات: شاشة الأذونات مفتوحة وتشرح السبب. بعد المنح نجدول التنبيهات فورًا.
      void requestNotificationPermission().then(async (granted) => {
        if (granted) await rescheduleNow(storeRef.current).catch(() => undefined);
      }).catch(() => undefined);
    });
  }, [navReady, router]);

  // الافتراضي تلقائي عند التحميل (applyAutomaticPrayerAlerts)؛ هذه شبكة أمان لمن لم يمر على التحميل بعد.
  useEffect(() => {
    if (!hydrated || autoDone.current || Platform.OS === "web") return;
    autoDone.current = true;
    updateStore((current) => applyAutomaticPrayerAlerts(current));
  }, [hydrated, updateStore]);

  return null;
}
