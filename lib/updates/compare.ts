// منطق مقارنة الإصدارات بلا اعتماد على react-native حتى يُختبر مباشرة.
export const LATEST_JSON_URL =
  "https://github.com/eslammohamedk123450-netizen/rafakkk/releases/latest/download/latest.json";

export type LatestInfo = { versionName?: string; versionCode?: number; apkUrl?: string; size?: number; notes?: string[]; notesEn?: string[] };
export type UpdateCheckResult = { available: boolean; currentVersionCode: number; latest: LatestInfo | null };

export async function compareWithLatest(
  fetcher: (url: string) => Promise<LatestInfo>,
  current: number,
  isWeb: boolean,
): Promise<UpdateCheckResult> {
  if (isWeb || !current) return { available: false, currentVersionCode: current, latest: null };
  try {
    const latest = await fetcher(LATEST_JSON_URL);
    const code = typeof latest?.versionCode === "number" ? latest.versionCode : 0;
    return { available: code > current, currentVersionCode: current, latest };
  } catch {
    return { available: false, currentVersionCode: current, latest: null };
  }
}
