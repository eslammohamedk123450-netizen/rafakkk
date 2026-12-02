import type { FamilySection } from "./family-data";
import { TAHARA_TOPICS } from "./tahara-data";
import { PRAYER_TOPICS } from "./prayer-data";
import { WORSHIP_FIQH_TOPICS } from "./worship-fiqh-data";

export const TAHARA_SECTIONS: FamilySection[] = [
  {
    id: "tahara",
    title: "الطهارة",
    description: "الوضوء خطوة بخطوة برسومات، ما يبطله، الغسل، والتيمم، والمسح على الخفين وقت البرد، وإزالة النجاسة عن الثوب والبدن، وآداب دخول الخلاء، وحكم الكلام في الحمام، ونجاسة بول الطفل.",
    topics: TAHARA_TOPICS,
  },
  {
    id: "prayer-adhkar",
    title: "الصلاة: أذكارها وقضاؤها",
    description: "أذكار القيام والركوع والسجود والتشهد، والصلاة الفائتة.",
    topics: PRAYER_TOPICS,
  },
  {
    id: "worship-fiqh",
    title: "مسائل في الطهارة والصلاة",
    description: "مسائل تفصيلية في التيمم والمسح على الخفين وغيرهما، من فتاوى دار الإفتاء المصرية مع بيان خلاف الفقهاء.",
    topics: WORSHIP_FIQH_TOPICS,
  },
];
