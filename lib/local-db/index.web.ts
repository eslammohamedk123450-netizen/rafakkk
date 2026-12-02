import AsyncStorage from "@react-native-async-storage/async-storage";

export type ContentRecord = {
  id: string;
  category: string;
  title: string;
  body: string;
  repetition?: string | null;
  sourceName: string;
  sourceReference: string;
  sourceUrl: string;
  authenticity?: string | null;
};

export type StoredContentRecord = ContentRecord & { origin: "builtin" | "published" };

const WEB_STATE_PREFIX = "suly-local-state:";
const WEB_CONTENT_KEY = "suly-local-content";
const WEB_CONTENT_VERSION_KEY = "suly-content-version";

export async function initializeLocalDatabase() {}

export async function readLocalState<T>(key: string, fallback: T): Promise<T> {
  const saved = await AsyncStorage.getItem(`${WEB_STATE_PREFIX}${key}`);
  if (!saved) return fallback;
  try {
    return JSON.parse(saved) as T;
  } catch {
    return fallback;
  }
}

export async function writeLocalState<T>(key: string, value: T) {
  await AsyncStorage.setItem(`${WEB_STATE_PREFIX}${key}`, JSON.stringify(value));
}

export async function getContentVersion() {
  return (await AsyncStorage.getItem(WEB_CONTENT_VERSION_KEY)) ?? "builtin-1";
}

export async function getContentEntries(): Promise<StoredContentRecord[]> {
  const saved = await AsyncStorage.getItem(WEB_CONTENT_KEY);
  if (!saved) return [];
  try {
    return JSON.parse(saved) as StoredContentRecord[];
  } catch {
    return [];
  }
}

export async function installBuiltinContent(entries: ContentRecord[], version: string) {
  const existing = await getContentEntries();
  const incomingById = new Map(entries.map((entry) => [entry.id, entry]));
  const existingIds = new Set(existing.map((entry) => entry.id));
  // سجلات المكتبة الأساسية التي لم تعد تُشحن مع التطبيق تُحذف (مثل بطاقة مكررة بلفظ خاطئ)،
  // ولا يُمس المحتوى المنشور ولا نصوص المستخدم.
  const kept = existing.filter((stored) => stored.origin !== "builtin" || incomingById.has(stored.id));
  const removedCount = existing.length - kept.length;
  const refreshed = kept.map((stored) => {
    const current = incomingById.get(stored.id);
    if (!current || stored.origin === "published") return stored;
    // Refresh built-in source metadata while preserving the user's saved text and state.
    return { ...stored, sourceName: current.sourceName, sourceReference: current.sourceReference };
  });
  const missing = entries.filter((entry) => !existingIds.has(entry.id));
  if (missing.length > 0 || removedCount > 0 || refreshed.some((entry, index) => entry !== kept[index])) {
    await AsyncStorage.setItem(
      WEB_CONTENT_KEY,
      JSON.stringify([
        ...refreshed,
        ...missing.map((entry) => ({ ...entry, origin: "builtin" as const })),
      ]),
    );
  }
  await AsyncStorage.setItem(WEB_CONTENT_VERSION_KEY, version);
}

export async function applyPublishedContent(entries: ContentRecord[], version: string) {
  const builtin = (await getContentEntries()).filter((entry) => entry.origin === "builtin");
  const published = entries.map((entry) => ({ ...entry, origin: "published" as const }));
  await AsyncStorage.setItem(WEB_CONTENT_KEY, JSON.stringify([...builtin, ...published]));
  await AsyncStorage.setItem(WEB_CONTENT_VERSION_KEY, version);
}
