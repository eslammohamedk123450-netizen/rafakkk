// أصوات الأذان غير الافتراضية: لا تُضمَّن في حزمة التطبيق، بل تُحمَّل عند الطلب من إصدار
// GitHub للمستودع نفسه وتُخزَّن على الجهاز، فتعمل بعدها بلا اتصال. الصوت الافتراضي
// (المؤذن الأول) يبقى مضمّنًا في الحزمة، فيعمل الأذان المجدول دائمًا بلا إنترنت.
import * as FileSystem from "expo-file-system/legacy";
import type { AdhanSoundId } from "./app-store";
import { ADHAN_SOUND_FILES } from "./notifications/plan";
import {
  DEFAULT_ADHAN_SOUND,
  adhanFilePath,
  effectiveAdhanSound,
  isRemoteAdhanSound,
  remoteAdhanUrl,
} from "./adhan-tones-core";

export { ADHAN_AUDIO_BASE_URL, DEFAULT_ADHAN_SOUND, REMOTE_ADHAN_ENABLED, REMOTE_ADHAN_FILES, effectiveAdhanSound, isRemoteAdhanSound, remoteAdhanUrl } from "./adhan-tones-core";

export function localAdhanUri(id: AdhanSoundId): string | null {
  return adhanFilePath(FileSystem.documentDirectory, id);
}

export async function isAdhanDownloaded(id: AdhanSoundId): Promise<boolean> {
  const uri = localAdhanUri(id);
  if (!uri) return false;
  try {
    return (await FileSystem.getInfoAsync(uri)).exists;
  } catch {
    return false;
  }
}

/** يحمّل صوت الأذان إلى الجهاز. لا ينجح إلا باكتمال الملف؛ يحذف أي بقايا عند الفشل. */
export async function downloadAdhanTone(
  id: AdhanSoundId,
  onProgress?: (ratio: number) => void,
): Promise<boolean> {
  const uri = localAdhanUri(id);
  const url = remoteAdhanUrl(id);
  if (!uri || !url) return false;
  try {
    await FileSystem.makeDirectoryAsync(FileSystem.documentDirectory + "adhan/", { intermediates: true }).catch(() => undefined);
    const task = FileSystem.createDownloadResumable(url, uri, {}, (event) => {
      if (event.totalBytesExpectedToWrite > 0) onProgress?.(event.totalBytesWritten / event.totalBytesExpectedToWrite);
    });
    const result = await task.downloadAsync();
    if (result && result.status >= 200 && result.status < 300) return true;
    void FileSystem.deleteAsync(uri, { idempotent: true }).catch(() => undefined);
    return false;
  } catch {
    void FileSystem.deleteAsync(uri, { idempotent: true }).catch(() => undefined);
    return false;
  }
}

/**
 * يحسم ما تحتاجه الجدولة: ملف الصوت الفعلي ومساره على الجهاز إن كان محمّلًا.
 * بهذا لا يُجدول أذان على ملف غير موجود أبدًا: غير المحمّل يرجع للصوت الافتراضي.
 */
export async function resolveAdhanForScheduling(
  selected: AdhanSoundId,
): Promise<{ id: AdhanSoundId; file: string; path: string | null }> {
  if (isRemoteAdhanSound(selected) && (await isAdhanDownloaded(selected))) {
    return { id: selected, file: ADHAN_SOUND_FILES[selected], path: localAdhanUri(selected) };
  }
  return { id: DEFAULT_ADHAN_SOUND, file: ADHAN_SOUND_FILES[DEFAULT_ADHAN_SOUND], path: null };
}
