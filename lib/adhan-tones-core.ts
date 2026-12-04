// منطق أصوات الأذان القابل للاختبار وحده: لا يلمس ملفات الجهاز ولا يستورد وحدات أصلية.
import type { AdhanSoundId } from "./app-store";

export const ADHAN_AUDIO_BASE_URL =
  "https://github.com/eslammohamedk123450-netizen/rafakkk/releases/download/adhan-audio-v1/";

/** الأصوات المتاحة للتحميل عند الطلب (غير المضمّنة في الحزمة). */
export const REMOTE_ADHAN_FILES: Partial<Record<AdhanSoundId, string>> = {
  adhan_2: "adhan_2.m4a",
  adhan_3: "adhan_3.mp3",
};

export const DEFAULT_ADHAN_SOUND: AdhanSoundId = "adhan_1";

export function isRemoteAdhanSound(id: AdhanSoundId): boolean {
  return Object.prototype.hasOwnProperty.call(REMOTE_ADHAN_FILES, id);
}

/** رابط تحميل الصوت، أو null إن كان مضمّنًا في الحزمة. */
export function remoteAdhanUrl(id: AdhanSoundId): string | null {
  const file = REMOTE_ADHAN_FILES[id];
  return file ? ADHAN_AUDIO_BASE_URL + file : null;
}

/** مسار الصوت المحمّل داخل مجلد المستندات، أو null إن كان مضمّنًا. */
export function adhanFilePath(documentDirectory: string | null, id: AdhanSoundId): string | null {
  const file = REMOTE_ADHAN_FILES[id];
  return file && documentDirectory ? documentDirectory + "adhan/" + file : null;
}

/** الصوت الفعلي: المختار إن كان مضمّنًا أو محمّلًا على الجهاز، وإلا الافتراضي المضمّن دائمًا. */
export function effectiveAdhanSound(selected: AdhanSoundId, downloaded: AdhanSoundId[]): AdhanSoundId {
  if (!isRemoteAdhanSound(selected)) return selected;
  return downloaded.includes(selected) ? selected : DEFAULT_ADHAN_SOUND;
}
