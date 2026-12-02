// تخزين الحزم على الجهاز (ملفات في مجلد التطبيق). الويب لا يستعمل الحزم: نسخة الويب تُنشر مع الحزم نفسها.
import * as FileSystem from "expo-file-system/legacy";
import { Platform } from "react-native";
import { validatePackFile, type PackEntry, type PackFile } from "./core";

export type InstalledIndex = { packs: Record<string, { revision: number }>; libraries: PackEntry[] };

const dir = () => `${FileSystem.documentDirectory}content-packs/`;
const indexPath = () => `${dir()}index.json`;
const packPath = (id: string) => `${dir()}${id}.json`;

export const packsSupported = () => Platform.OS !== "web" && !!FileSystem.documentDirectory;

export async function readIndex(): Promise<InstalledIndex> {
  if (!packsSupported()) return { packs: {}, libraries: [] };
  try {
    const raw = JSON.parse(await FileSystem.readAsStringAsync(indexPath())) as Partial<InstalledIndex>;
    return { packs: raw.packs ?? {}, libraries: Array.isArray(raw.libraries) ? raw.libraries : [] };
  } catch {
    return { packs: {}, libraries: [] };
  }
}

async function writeIndex(index: InstalledIndex) {
  const tmp = `${indexPath()}.tmp`;
  await FileSystem.writeAsStringAsync(tmp, JSON.stringify(index));
  await FileSystem.deleteAsync(indexPath(), { idempotent: true });
  await FileSystem.moveAsync({ from: tmp, to: indexPath() });
}

/** يكتب الحزمة في ملف مؤقت ثم يستبدل القديم، فلا تبقى حزمة نصف مكتوبة إن انقطع التنزيل. */
export async function writePack(entry: PackEntry, text: string) {
  await FileSystem.makeDirectoryAsync(dir(), { intermediates: true }).catch(() => undefined);
  const tmp = `${packPath(entry.id)}.tmp`;
  try {
    await FileSystem.writeAsStringAsync(tmp, text);
    await FileSystem.deleteAsync(packPath(entry.id), { idempotent: true });
    await FileSystem.moveAsync({ from: tmp, to: packPath(entry.id) });
  } catch (error) {
    // التخزين ممتلئ أو انقطعت الكتابة: لا نترك ملفًا مؤقتًا نصف مكتوب، والفهرس لم يتغيّر.
    await FileSystem.deleteAsync(tmp, { idempotent: true }).catch(() => undefined);
    throw error;
  }
  const index = await readIndex();
  index.packs[entry.id] = { revision: entry.revision };
  await writeIndex(index);
}

export async function saveLibraries(entries: PackEntry[]) {
  const index = await readIndex();
  index.libraries = entries;
  await FileSystem.makeDirectoryAsync(dir(), { intermediates: true }).catch(() => undefined);
  await writeIndex(index);
}

/** يقرأ الحزمة المثبّتة ويتحقق منها؛ التالف يُتجاهل ويبقى المدمج، ويُحذف ليُنزَّل من جديد في المزامنة القادمة. */
export async function readPack(id: string): Promise<PackFile | null> {
  if (!packsSupported()) return null;
  let text: string;
  try {
    text = await FileSystem.readAsStringAsync(packPath(id));
  } catch {
    return null;
  }
  try {
    const parsed = validatePackFile(JSON.parse(text));
    if (parsed && parsed.id === id) return parsed;
  } catch { /* تالف */ }
  await removePack(id).catch(() => undefined);
  return null;
}

export async function packFileExists(id: string): Promise<boolean> {
  if (!packsSupported()) return false;
  const info = await FileSystem.getInfoAsync(packPath(id));
  return info.exists;
}

/** يحذف الحزمة وسطرها في الفهرس: للتالف أو لما صار المدمج أحدث منه. */
export async function removePack(id: string) {
  if (!packsSupported()) return;
  await FileSystem.deleteAsync(packPath(id), { idempotent: true });
  const index = await readIndex();
  if (id in index.packs) {
    delete index.packs[id];
    await writeIndex(index);
  }
}
