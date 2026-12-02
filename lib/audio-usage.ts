import AsyncStorage from "@react-native-async-storage/async-storage";

// تقدير استهلاك الإنترنت للصوت على الجهاز فقط: معدل البت المفترض × زمن التشغيل. لا يُرسل شيء لأي خادم.

export type UsageKind = "radio" | "reciter" | "quran";
export type UsageMonth = Record<UsageKind, number>;
export type UsageStore = Record<string, UsageMonth>;

/** معدلات بت مفترضة (كيلوبت/ث): الخوادم لا تعلن معدلها، فالرقم تقدير وليس قياسًا. */
export const ASSUMED_KBPS: Record<UsageKind, number> = { radio: 64, reciter: 64, quran: 64 };

export function estimateBytes(kbps: number, seconds: number): number {
  if (!(kbps > 0) || !(seconds > 0)) return 0;
  return Math.round((kbps * 1000 * seconds) / 8);
}

export function monthKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function emptyMonth(): UsageMonth {
  return { radio: 0, reciter: 0, quran: 0 };
}

export function addUsage(store: UsageStore, kind: UsageKind, seconds: number, kbps = ASSUMED_KBPS[kind], now = new Date()): UsageStore {
  const key = monthKey(now);
  const month = { ...emptyMonth(), ...store[key] };
  month[kind] += estimateBytes(kbps, seconds);
  return { ...store, [key]: month };
}

export function sanitizeUsage(value: unknown): UsageStore {
  if (!value || typeof value !== "object") return {};
  const out: UsageStore = {};
  for (const [key, raw] of Object.entries(value as Record<string, Partial<UsageMonth>>)) {
    if (!/^\d{4}-\d{2}$/.test(key) || !raw || typeof raw !== "object") continue;
    const month = emptyMonth();
    for (const kind of Object.keys(month) as UsageKind[]) {
      const n = Number(raw[kind]);
      month[kind] = Number.isFinite(n) && n > 0 ? n : 0;
    }
    out[key] = month;
  }
  return out;
}

export function totalBytes(month: UsageMonth): number {
  return month.radio + month.reciter + month.quran;
}

/** ميجابايت بمنزلة عشرية واحدة، أو كيلوبايت للأرقام الصغيرة. */
export function formatBytes(bytes: number): { value: number; unit: "KB" | "MB" | "GB" } {
  if (bytes >= 1024 ** 3) return { value: Math.round((bytes / 1024 ** 3) * 10) / 10, unit: "GB" };
  if (bytes >= 1024 ** 2) return { value: Math.round((bytes / 1024 ** 2) * 10) / 10, unit: "MB" };
  return { value: Math.round(bytes / 1024), unit: "KB" };
}

const USAGE_KEY = "suly.audioUsage.v1";
let writeChain: Promise<unknown> = Promise.resolve();

export async function readUsage(): Promise<UsageStore> {
  try {
    const raw = await AsyncStorage.getItem(USAGE_KEY);
    return sanitizeUsage(raw ? JSON.parse(raw) : {});
  } catch {
    return {};
  }
}

/** يضيف زمن تشغيل إلى العدّاد المحفوظ (قراءة ثم كتابة بالتسلسل حتى لا تتداخل الشاشات)، ويعيد الحالة الجديدة. */
export function recordUsage(kind: UsageKind, seconds: number, kbps = ASSUMED_KBPS[kind]): Promise<UsageStore> {
  const job = writeChain.then(async () => {
    const next = addUsage(await readUsage(), kind, seconds, kbps);
    try { await AsyncStorage.setItem(USAGE_KEY, JSON.stringify(next)); } catch { /* the estimate is best effort */ }
    return next;
  });
  writeChain = job.catch(() => undefined);
  return job;
}
