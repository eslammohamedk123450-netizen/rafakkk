// تكرار الآية للحفظ بصوت القارئ: رقم الآية العالمي (١ إلى ٦٢٣٦) وروابط الصوت.
// المصدر: شبكة cdn.islamic.network التابعة لمشروع AlQuran Cloud، بنسق
// https://cdn.islamic.network/quran/audio/128/<edition>/<globalAyahNumber>.mp3
// وقد تحققنا من معرّفات النسخ (editions) عبر api.alquran.cloud/v1/edition?format=audio&language=ar.
import { QURAN_SURAHS } from "./index";

export type AyahAudioReciter = {
  /** معرّف ثابت يُستخدم في مفاتيح الترجمة. */
  id: string;
  /** معرّف النسخة في شبكة الصوت. */
  edition: string;
};

export const AYAH_AUDIO_RECITERS: AyahAudioReciter[] = [
  { id: "alafasy", edition: "ar.alafasy" },
  { id: "husary", edition: "ar.husary" },
  { id: "abdulbasit", edition: "ar.abdulbasitmurattal" },
  { id: "minshawi", edition: "ar.minshawi" },
];

export const REPEAT_OPTIONS = [3, 5, 10] as const;

/** عدد آيات كل سورة بحسب بيانات التطبيق نفسها، لحساب رقم الآية العالمي. */
const SURAH_OFFSETS: number[] = (() => {
  const offsets: number[] = [];
  let total = 0;
  for (const surah of [...QURAN_SURAHS].sort((a, b) => a.id - b.id)) {
    offsets[surah.id] = total;
    total += surah.verseCount;
  }
  return offsets;
})();

/** رقم الآية العالمي في المصحف (الفاتحة ١ = ١)، أو null لمدخلات غير صالحة. */
export function globalAyahNumber(surah: number, ayah: number): number | null {
  const meta = QURAN_SURAHS.find((s) => s.id === surah);
  if (!meta || !Number.isInteger(ayah) || ayah < 1 || ayah > meta.verseCount) return null;
  return (SURAH_OFFSETS[surah] ?? 0) + ayah;
}

/** رابط صوت الآية لنسخة قارئ معينة، أو null إن تعذر حساب الرقم العالمي. */
export function ayahAudioUrl(edition: string, surah: number, ayah: number): string | null {
  const global = globalAyahNumber(surah, ayah);
  if (global === null) return null;
  return `https://cdn.islamic.network/quran/audio/128/${edition}/${global}.mp3`;
}
