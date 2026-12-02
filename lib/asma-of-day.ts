// اسم الله اليوم: يدور على التسعة والتسعين بالترتيب، فيمر كل اسم مرة كل تسعة وتسعين يومًا.
// المفتاح هو التاريخ المحلي (yyyy-mm-dd)، فيثبت الاسم طوال اليوم على كل الأجهزة.
import { ASMA_NAMES, type AsmaName } from "./content/asma-names";

export function asmaTopicId(num: number): string {
  return "asma-n" + num;
}

function dayNumber(dateKey: string): number {
  const [year, month, day] = dateKey.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

export function getNameOfTheDay(dateKey: string): AsmaName {
  const count = ASMA_NAMES.length;
  const index = ((dayNumber(dateKey) % count) + count) % count;
  return ASMA_NAMES[index];
}
