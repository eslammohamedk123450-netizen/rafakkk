// يفحص التحديث عند تشغيل التطبيق ويعرض تنبيهًا بزر تحميل عند وجود نسخة أحدث.
import { useEffect } from "react";
import { Alert, Linking, Platform } from "react-native";
import { checkForUpdate } from "@/lib/updates/update-check";

export function UpdateCheck() {
  useEffect(() => {
    if (Platform.OS === "web") return;
    const timer = setTimeout(() => {
      void checkForUpdate().then((r) => {
        if (!r.available || !r.latest?.apkUrl) return;
        const url = r.latest.apkUrl;
        Alert.alert(
          "يتوفر تحديث جديد",
          r.latest.versionName ? `الإصدار ${r.latest.versionName} متاح الآن.` : "إصدار جديد متاح الآن.",
          [
            { text: "لاحقًا", style: "cancel" },
            { text: "تحميل التحديث", onPress: () => { Linking.openURL(url).catch(() => undefined); } },
          ],
        );
      }).catch(() => undefined);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
  return null;
}
