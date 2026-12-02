import type { FamilySection } from "./family-data";
import { ARBAEEN_TOPICS } from "./arbaeen-data";

const range = (from: number, to: number) => ARBAEEN_TOPICS.filter((t) => {
  const n = Number(t.id.replace("arbaeen-", ""));
  return n >= from && n <= to;
});

export const ARBAEEN_SECTIONS: FamilySection[] = [
  {
    id: "arbaeen-1-14",
    title: "الأحاديث ١ إلى ١٤",
    description: "النية وحديث جبريل وأركان الإسلام والقدر والبدعة والحلال والحرام والنصيحة والاستطاعة والكسب الطيب، بشرح مبسط في ثلاثة فصول لكل حديث.",
    topics: range(1, 14),
  },
  {
    id: "arbaeen-15-28",
    title: "الأحاديث ١٥ إلى ٢٨",
    description: "حفظ اللسان والغضب والإحسان والتقوى والحياء والاستقامة والفرائض والطهور وتحريم الظلم والصدقة وحسن الخلق ولزوم السنة، بشرح مبسط في ثلاثة فصول لكل حديث.",
    topics: range(15, 28),
  },
  {
    id: "arbaeen-29-42",
    title: "الأحاديث ٢٩ إلى ٤٢",
    description: "أبواب الخير وحدود الله والزهد ونفي الضرر والبينة وتغيير المنكر وأخوة الإسلام وبقية الأربعين، بشرح مبسط في ثلاثة فصول لكل حديث.",
    topics: range(29, 42),
  },
].filter((s) => s.topics.length > 0);
