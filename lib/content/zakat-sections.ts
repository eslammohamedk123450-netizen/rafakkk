import type { FamilySection } from "./family-data";
import { ZAKAT_TOPICS } from "./zakat-data";
import { TAZKIYA_TOPICS } from "./zakat-tazkiya-data";
import { ZAKAT_FIQH_TOPICS } from "./zakat-fiqh-data";
import { SADAQA_FIQH_TOPICS } from "./sadaqa-fiqh-data";


export const ZAKAT_SECTIONS: FamilySection[] = [
  {
    id: "zakat-guide",
    title: "دليل الزكاة",
    description: "على من تجب الزكاة وشروطها، وزكاة الزروع والثمار، ومصارف الزكاة، وحكم تأخير إخراج الزكاة وتقسيطها، وعيار النصاب الذي يحسب به، وزكاة عروض التجارة، وزكاة حلي المرأة من الذهب، وزكاة الأسهم والشركات، مع الآيات والأحاديث. والنصاب وزكاة التجارة والحلي والأسهم في المدرسة الدينية.",
    topics: ZAKAT_TOPICS,
  },
  {
    id: "tazkiya-mal",
    title: "نصوص في تزكية المال",
    description: "نصان طويلان: تزكية المال في القرآن الكريم، والإنفاق والبخل في السنة النبوية، بآيات محكمة وأحاديث صحيحة.",
    topics: TAZKIYA_TOPICS,
  },
  { id: "zakat-fiqh", title: "مسائل الزكاة", description: "مسائل مفصلة في الزكاة من فتاوى دار الإفتاء المصرية", topics: ZAKAT_FIQH_TOPICS },
  { id: "sadaqa-fiqh", title: "الصدقة والوقف", description: "x", topics: SADAQA_FIQH_TOPICS },
];
