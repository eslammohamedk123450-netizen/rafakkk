import type { FamilySection } from "./family-data";
import { SIGNS_TOPIC } from "./signs-data";

// قسم فيه موضوع واحد: يفتح الدرس مباشرة بلا مستوى أيقونات إضافي.
export const SIGNS_SECTIONS: FamilySection[] = [
  {
    id: "signs-hour",
    title: "علامات الساعة",
    description: "العلامات الصغرى والكبرى بالترتيب من أحاديث صحيح البخاري وصحيح مسلم، مع دروس مبسطة.",
    topics: [SIGNS_TOPIC],
  },
];
