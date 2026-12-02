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
  await FileSystem.writeAsStringAsync(tmp, text);
  await FileSystem.deleteAsync(packPath(entry.id), { idempotent: true });
  await FileSystem.moveAsync({ from: tmp, to: packPath(entry.id) });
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

/** يقرأ الحزمة المثبّتة ويتحقق منها؛ التالف يُتجاهل ويبقى المدمج. */
export async function readPack(id: string): Promise<PackFile | null> {
  if (!packsSupported()) return null;
  try {
    const parsed = validatePackFile(JSON.parse(await FileSystem.readAsStringAsync(packPath(id))));
    return parsed && parsed.id === id ? parsed : null;
  } catch {
    return null;
  }
}
