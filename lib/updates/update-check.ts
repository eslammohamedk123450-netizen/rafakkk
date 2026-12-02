// فحص التحديث داخل التطبيق (تطبيق الجوال فقط، لا يعمل على الويب).
// يقرأ latest.json من أحدث إصدار على GitHub ويقارن versionCode بالحالي.
import { Platform } from "react-native";
import Constants from "expo-constants";

export const LATEST_JSON_URL =
  "https://github.com/eslammohamedk123450-netizen/rafakkk/releases/latest/download/latest.json";

export type LatestInfo = {
  versionName?: string;
  versionCode?: number;
  apkUrl?: string;
  size?: number;
};

export type UpdateCheckResult = {
  available: boolean;
  currentVersionCode: number;
  latest: LatestInfo | null;
};

export function currentVersionCode(): number {
  const vc = (Constants.expoConfig as { android?: { versionCode?: number } } | null)?.android?.versionCode;
  return typeof vc === "number" ? vc : 0;
}

export async function checkForUpdate(
  fetcher: (url: string) => Promise<LatestInfo> = defaultFetchLatest,
  current: number = currentVersionCode(),
): Promise<UpdateCheckResult> {
  if (Platform.OS === "web") {
    return { available: false, currentVersionCode: current, latest: null };
  }
  if (!current) {
    return { available: false, currentVersionCode: current, latest: null };
  }
  try {
    const latest = await fetcher(LATEST_JSON_URL);
    const latestCode = typeof latest?.versionCode === "number" ? latest.versionCode : 0;
    return {
      available: latestCode > current,
      currentVersionCode: current,
      latest,
    };
  } catch {
    return { available: false, currentVersionCode: current, latest: null };
  }
}

async function defaultFetchLatest(url: string): Promise<LatestInfo> {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`latest.json ${res.status}`);
  return (await res.json()) as LatestInfo;
}
