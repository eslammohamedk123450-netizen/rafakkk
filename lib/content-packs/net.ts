import { Platform } from "react-native";
import { requireOptionalNativeModule } from "expo-modules-core";
import type { NetState } from "./core";

type SulyNetNative = { networkType(): string };

/** نوع الشبكة. بلا الوحدة الأصلية (نسخة قديمة) يعود "unknown" فلا تُنزَّل إلا الحزم الصغيرة. */
export function currentNetState(): NetState {
  if (Platform.OS !== "android") return "unknown";
  try {
    const mod = requireOptionalNativeModule<SulyNetNative>("SulyNet");
    const v = mod?.networkType();
    return v === "wifi" || v === "cellular" || v === "offline" ? v : "unknown";
  } catch {
    return "unknown";
  }
}
