import type { FamilySection } from "./family-data";
import { ZAKAT_TOPICS } from "./zakat-data";

export const ZAKAT_SECTIONS: FamilySection[] = [
  {
    id: "zakat-guide",
    title: "دليل الزكاة",
    description: "على من تجب الزكاة وشروطها، وزكاة الزروع والثمار، ومصارف الزكاة، من فتاوى دار الإفتاء المصرية والآيات والأحاديث. والنصاب وزكاة التجارة والحلي والأسهم في المدرسة الدينية.",
    topics: ZAKAT_TOPICS,
  },
];
