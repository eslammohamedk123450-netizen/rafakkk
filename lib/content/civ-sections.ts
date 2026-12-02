import type { FamilySection } from "./family-data";
import { CIV_GREEKS_TOPICS } from "./civ-greeks-data";
import { CIV_ROMANS_TOPICS } from "./civ-romans-data";

// كل حضارة أو دولة قسم، وكل قسم فيه محاضرتها مقسّمة إلى فصول.
export const CIV_SECTIONS: FamilySection[] = [
  {
    id: "civ-greeks",
    title: "اليونان",
    description: "من الإسكندر المقدوني إلى دولة البطالسة، وانتقال الملك إلى الروم.",
    topics: CIV_GREEKS_TOPICS,
  },
  {
    id: "civ-romans",
    title: "الروم",
    description: "من أغسطس قيصر إلى هرقل، وصراع الروم والفرس، وظهور العرب.",
    topics: CIV_ROMANS_TOPICS,
  },
];
