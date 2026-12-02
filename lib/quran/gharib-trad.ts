import tradPayload from "../../assets/quran/gharib-trad.json";
import { type GharibEntry } from "./gharib";

const trad = (tradPayload as unknown as { v: Record<string, GharibEntry[]> }).v;

/** Classical books shown behind the "more detail" button; book index 0 and 1 below. */
export const GHARIB_TRAD_BOOKS = [
  { name: "تذكرة الأريب في تفسير الغريب", author: "ابن الجوزي" },
  { name: "التبيان في تفسير غريب القرآن", author: "ابن الهائم" },
] as const;

/** Classical entries of the ayah that overlap the words of the given (simple) entry. */
export function getTradDetail(surah: number, ayah: number, entry: GharibEntry): GharibEntry[] {
  const list = trad[`${surah}:${ayah}`] ?? [];
  const start = entry[0];
  const end = entry[0] + entry[1];
  return list.filter((item) => item[0] < end && start < item[0] + item[1]);
}
