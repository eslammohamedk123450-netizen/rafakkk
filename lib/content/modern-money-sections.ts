import type { FamilySection } from "./family-data";
import { MODERN_MONEY_TOPICS } from "./modern-money-data";
import { MUAMALAT_FIQH_TOPICS } from "./muamalat-fiqh-data";

export const MODERN_MONEY_SECTIONS: FamilySection[] = [
  {
    id: "modern-money",
    title: "المال الحديث",
    description: "البنوك والشهادات والصناديق والتأمين والعمل والتجارة الإلكترونية، من فتاوى دار الإفتاء المصرية.",
    topics: MODERN_MONEY_TOPICS,
  },
  {
    id: "muamalat-fiqh",
    title: "فقه المعاملات",
    description: "الرهن والوديعة واللقطة والغصب والكفالة والشفعة والإجارة والشركة والخيار، من فتاوى دار الإفتاء المصرية مع بيان خلاف الفقهاء.",
    topics: MUAMALAT_FIQH_TOPICS,
  },
];
