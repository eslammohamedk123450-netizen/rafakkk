import type { FamilySection } from "./family-data";
import { BELIEVERS_DUAS_TOPICS, PROPHETS_DUAS_TOPICS } from "./prophets-duas-data";

export const PROPHETS_DUAS_SECTIONS: FamilySection[] = [
  {
    id: "prophets-duas",
    title: "دعاء الأنبياء",
    description: "أدعية الأنبياء في القرآن الكريم، ومعناها كما فسرها ابن كثير.",
    topics: PROPHETS_DUAS_TOPICS,
  },
  {
    id: "believers-duas",
    title: "أدعية المؤمنين في القرآن",
    description: "أدعية «ربنا» التي علمنا الله إياها، ودعاء الملائكة للمؤمنين.",
    topics: BELIEVERS_DUAS_TOPICS,
  },
];
