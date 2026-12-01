import tafsirPayload from "../../assets/quran/tafsir-muyassar.json";

const tafsir = tafsirPayload as unknown as Record<string, string[]>;

export const TAFSIR_SOURCE_LABEL = "التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف";

export function getAyahTafsir(surah: number, ayah: number): string | null {
  return tafsir[String(surah)]?.[ayah - 1] ?? null;
}
