// يفحص حزم المحتوى بصمت عند تشغيل التطبيق وعند عودته للواجهة (بحد أدنى ست ساعات بين الفحوص).
import { useEffect } from "react";
import { AppState, Platform } from "react-native";
import { runContentSync } from "@/lib/content-packs/run";

export function ContentPackSync() {
  useEffect(() => {
    if (Platform.OS === "web") return;
    const timer = setTimeout(() => { void runContentSync().catch(() => undefined); }, 10_000);
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") void runContentSync().catch(() => undefined);
    });
    return () => { clearTimeout(timer); sub.remove(); };
  }, []);
  return null;
}
