import type { FamilySection } from "./family-data";
import { SCIENTISTS_TOPICS } from "./scientists-data";

// قسم واحد للعلماء المسلمين، وفيه محاضرة لكل عالم مقسّمة إلى فصول.
export const SCIENTISTS_SECTIONS: FamilySection[] = [
  {
    id: "scientists",
    title: "العلماء المسلمون",
    description: "الخوارزمي وابن الهيثم والرازي وابن سينا والبيروني وجابر بن حيان، من مصادر مسماة.",
    topics: SCIENTISTS_TOPICS,
  },
];
