// يفحص حزم المحتوى بصمت عند تشغيل التطبيق وعند عودته للواجهة (بحد أدنى ست ساعات بين الفحوص).
import { useEffect } from "react";
import { AppState, Platform } from "react-native";
import { preloadInstalled } from "@/lib/content-packs/loader";
import { effectiveAdhkar } from "@/lib/content/adhkar-pack";
import { BUILTIN_CONTENT, BUILTIN_CONTENT_VERSION } from "@/lib/content/seed";
import { installBuiltinContent } from "@/lib/local-db";
import { runContentSync } from "@/lib/content-packs/run";

// بعد المزامنة نحمّل الحزم ثم نثبّت الأذكار (سجلات جديدة فقط تُضاف، ونص الموجود لا يتغير).
const afterSync = async () => {
  await preloadInstalled();
  const adhkar = effectiveAdhkar();
  if (adhkar !== BUILTIN_CONTENT) await installBuiltinContent(adhkar, BUILTIN_CONTENT_VERSION);
};
const sync = () => runContentSync().then(afterSync).catch(() => undefined);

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
