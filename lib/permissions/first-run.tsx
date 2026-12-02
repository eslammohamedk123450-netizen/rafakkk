import { useEffect, useRef } from "react";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRootNavigationState, useRouter, type Href } from "expo-router";
import { useAppStore } from "@/lib/app-store";
import { enableAllPrayerAlerts, prayerAlertsNeverConfigured } from "@/lib/notifications/enable-all";
import { readGuideAck, readNotificationsGranted, shouldShowGuideOnLaunch } from "@/lib/permissions/guide";

const AUTO_ENABLE_KEY = "@rafeeq_adhan_autoenable_v1";

/** يفتح دليل الأذونات مرة واحدة في أول تشغيل، ويشغّل أذان الصلوات الخمس مرة واحدة إن كان الإذن ممنوحًا ولم يضبط المستخدم شيئًا. */
export function FirstRunPermissionsGate() {
  const router = useRouter();
  const { store, hydrated, updateStore } = useAppStore();
  const navReady = Boolean(useRootNavigationState()?.key);
  const guideDone = useRef(false);
  const autoDone = useRef(false);

  useEffect(() => {
    if (!navReady || guideDone.current || Platform.OS === "web") return;
    guideDone.current = true;
    void readGuideAck().then((ack) => {
      if (shouldShowGuideOnLaunch(ack, Platform.OS)) router.push("/permissions" as Href);
    });
  }, [navReady, router]);

  useEffect(() => {
    if (!hydrated || autoDone.current || Platform.OS === "web") return;
    autoDone.current = true;
    void (async () => {
      if ((await AsyncStorage.getItem(AUTO_ENABLE_KEY)) === "1") return;
      await AsyncStorage.setItem(AUTO_ENABLE_KEY, "1");
      if (!prayerAlertsNeverConfigured(store.notificationPrefs)) return;
      if (!(await readNotificationsGranted())) return;
      updateStore((current) => (prayerAlertsNeverConfigured(current.notificationPrefs) ? enableAllPrayerAlerts(current) : current));
    })();
  }, [hydrated, store.notificationPrefs, updateStore]);

  return null;
}
