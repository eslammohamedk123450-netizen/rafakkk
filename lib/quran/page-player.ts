/** مصادر تلاوة آية آية من everyayah.com، ومنطق التشغيل المتتابع مع تقليب الصفحة والتكرار. */
export type AyahReciter = { id: string; name: string; folder: string };

export const AYAH_RECITERS: AyahReciter[] = [
  { id: "alafasy", name: "مشاري العفاسي", folder: "Alafasy_64kbps" },
  { id: "husary", name: "محمود خليل الحصري", folder: "Husary_64kbps" },
  { id: "basit", name: "عبد الباسط عبد الصمد (مرتل)", folder: "Abdul_Basit_Murattal_64kbps" },
  { id: "minshawy", name: "محمد صديق المنشاوي (مرتل)", folder: "Minshawy_Murattal_128kbps" },
  { id: "maher", name: "ماهر المعيقلي", folder: "Maher_AlMuaiqly_64kbps" },
  { id: "hudhaify", name: "علي الحذيفي", folder: "Hudhaify_64kbps" },
];

export function ayahAudioUrl(folder: string, surah: number, ayah: number): string {
  return `https://everyayah.com/data/${folder}/${String(surah).padStart(3, "0")}${String(ayah).padStart(3, "0")}.mp3`;
}

/** معدل البت بالكيلوبت في الثانية من اسم المجلد، وإلا ٦٤. */
export function folderKbps(folder: string): number {
  const match = /_(\d+)kbps$/.exec(folder);
  return match ? Number(match[1]) : 64;
}

export function pageImageUrl(page: number): string {
  return `https://files.quran.app/hafs/madani/width_1024/page${String(page).padStart(3, "0")}.png`;
}

export type PlayState = { page: number; index: number; pass: number };
export type PlayConfig = { repeat: number; autoTurn: boolean; lastPage?: number };

/** الخطوة التالية بعد انتهاء آية: الآية التالية، ثم تكرار الصفحة، ثم تقليبها. null يعني انتهى التشغيل. */
export function nextPlayStep(state: PlayState, config: PlayConfig, ayahCount: number): PlayState | null {
  const repeat = Math.max(1, Math.floor(config.repeat));
  if (state.index < ayahCount - 1) return { ...state, index: state.index + 1 };
  if (state.pass < repeat) return { page: state.page, index: 0, pass: state.pass + 1 };
  const last = config.lastPage ?? 604;
  if (config.autoTurn && state.page < last) return { page: state.page + 1, index: 0, pass: 1 };
  return null;
}
