import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";
import { Platform } from "react-native";
import { currentVersionCode } from "@/lib/updates/update-check";
import { BUILTIN_PACK_REVISIONS, syncPacks, verifyInstalled, type SyncReport } from "./core";
import { invalidatePacks } from "./loader";
import { currentNetState } from "./net";
import { packFileExists, packsSupported, readIndex, removePack, saveLibraries, writePack } from "./store";

/** موقع Pages للمشروع: public/content يُنشر مع الويب. */
export const CONTENT_PACKS_BASE_URL = "https://rafeeq.suly.cloud/content";
const CELLULAR_KEY = "suly-packs-cellular";
const LAST_CHECK_KEY = "suly-packs-last-check";
const LAST_RESULT_KEY = "suly-packs-last-result";
const MIN_INTERVAL_MS = 6 * 60 * 60 * 1000;

export async function getAllowCellular() {
  return (await AsyncStorage.getItem(CELLULAR_KEY)) === "1";
}
export async function setAllowCellular(value: boolean) {
  await AsyncStorage.setItem(CELLULAR_KEY, value ? "1" : "0");
}
export type LastResult = { at: number; updated: string[]; failed: string[]; reason?: string };
export async function getLastResult(): Promise<LastResult | null> {
  try { return JSON.parse((await AsyncStorage.getItem(LAST_RESULT_KEY)) ?? "null"); } catch { return null; }
}

export async function fetchText(url: string) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30_000);
  try {
    const res = await fetch(url, { cache: "no-store", signal: controller.signal });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

/** يفحص الحزم وينزّل ما تغيّر فقط. صامت: أي فشل يُبقي المحتوى الحالي. force يتجاوز فاصل الست ساعات. */
let inFlight: Promise<SyncReport | null> | null = null;

/** مزامنة واحدة في كل مرة: التشغيل والعودة للواجهة قد يطلبانها معًا، ولا نريد كتابتين على الملف نفسه. */
export function runContentSync(force = false): Promise<SyncReport | null> {
  if (!inFlight) inFlight = runContentSyncOnce(force).finally(() => { inFlight = null; });
  return inFlight;
}

async function runContentSyncOnce(force: boolean): Promise<SyncReport | null> {
  if (Platform.OS === "web" || !packsSupported()) return null;
  const last = Number((await AsyncStorage.getItem(LAST_CHECK_KEY)) ?? 0);
  if (!force && Date.now() - last < MIN_INTERVAL_MS) return null;
  const report = await syncPacks({
    baseUrl: CONTENT_PACKS_BASE_URL,
    fetchText,
    sha256: (text) => Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, text),
    installedRevisions: async () => verifyInstalled(Object.fromEntries(Object.entries((await readIndex()).packs).map(([id, v]) => [id, v.revision])), packFileExists),
    builtinRevisions: BUILTIN_PACK_REVISIONS,
    writePack,
    removePack,
    appVersionCode: currentVersionCode(),
    net: currentNetState(),
    allowCellular: await getAllowCellular(),
    saveIndex: saveLibraries,
  });
  if (report.checked) await AsyncStorage.setItem(LAST_CHECK_KEY, String(Date.now()));
  await AsyncStorage.setItem(LAST_RESULT_KEY, JSON.stringify({ at: Date.now(), updated: report.updated, failed: report.failed, reason: report.reason }));
  if (report.updated.length || report.removed?.length) invalidatePacks();
  return report;
}
