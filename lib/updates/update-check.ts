// فحص التحديث داخل التطبيق (تطبيق الجوال فقط، لا يعمل على الويب).
import { Platform } from "react-native";
import Constants from "expo-constants";
import { compareWithLatest, type LatestInfo, type UpdateCheckResult } from "./compare";

export { LATEST_JSON_URL } from "./compare";
export type { LatestInfo, UpdateCheckResult } from "./compare";

export function currentVersionCode(): number {
  const vc = (Constants.expoConfig as { android?: { versionCode?: number } } | null)?.android?.versionCode;
  return typeof vc === "number" ? vc : 0;
}

async function defaultFetchLatest(url: string): Promise<LatestInfo> {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`latest.json ${res.status}`);
  return (await res.json()) as LatestInfo;
}

export function checkForUpdate(): Promise<UpdateCheckResult> {
  return compareWithLatest(defaultFetchLatest, currentVersionCode(), Platform.OS === "web");
}
