import type { FamilySection } from "./family-data";
import { TAHARA_TOPICS } from "./tahara-data";
import { PRAYER_TOPICS } from "./prayer-data";

export const TAHARA_SECTIONS: FamilySection[] = [
  {
    id: "tahara",
    title: "الطهارة",
    description: "الوضوء خطوة بخطوة برسومات، ما يبطله، الغسل، والتيمم.",
    topics: TAHARA_TOPICS,
  },
  {
    id: "prayer-adhkar",
    title: "أذكار الصلاة",
    description: "أذكار القيام والركوع والسجود والتشهد من الأحاديث الصحيحة.",
    topics: PRAYER_TOPICS,
  },
];
