import { useEffect, useRef } from "react";
import { Platform } from "react-native";
import { useRootNavigationState, useRouter, type Href } from "expo-router";
import { readGuideAck, shouldShowGuideOnLaunch } from "@/lib/permissions/guide";

/** يفتح دليل الأذونات مرة واحدة في أول تشغيل على الهاتف. */
export function FirstRunPermissionsGate() {
  const router = useRouter();
  const navReady = Boolean(useRootNavigationState()?.key);
  const done = useRef(false);
  useEffect(() => {
    if (!navReady || done.current || Platform.OS === "web") return;
    done.current = true;
    void readGuideAck().then((ack) => {
      if (shouldShowGuideOnLaunch(ack, Platform.OS)) router.push("/permissions" as Href);
    });
  }, [navReady, router]);
  return null;
}
