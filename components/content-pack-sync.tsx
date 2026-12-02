// يفحص حزم المحتوى بصمت عند تشغيل التطبيق وعند عودته للواجهة (بحد أدنى ست ساعات بين الفحوص).
import { useEffect } from "react";
import { AppState, Platform } from "react-native";
import { preloadInstalled } from "@/lib/content-packs/loader";
import { runContentSync } from "@/lib/content-packs/run";

const sync = () => runContentSync().then(() => preloadInstalled()).catch(() => undefined);

export function ContentPackSync() {
  useEffect(() => {
    if (Platform.OS === "web") return;
    void preloadInstalled().catch(() => undefined);
    const timer = setTimeout(() => { void sync(); }, 10_000);
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") void sync();
    });
    return () => { clearTimeout(timer); sub.remove(); };
  }, []);
  return null;
}
