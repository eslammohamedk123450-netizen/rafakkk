// الأحاديث: المدمجة، أو حزمة أحدث منها إن نزلت وكانت سليمة.
import { packDataSync } from "../content-packs/registry";
import { HADITHS, type Hadith } from "./hadith-data";

export function activeHadiths(): Hadith[] {
  return packDataSync<Hadith[]>("hadith", HADITHS);
}
