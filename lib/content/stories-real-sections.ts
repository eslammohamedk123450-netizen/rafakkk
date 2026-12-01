import type { FamilySection } from "./family-data";
import { STORIES_REAL_TOPICS } from "./stories-real-data";

const byId = (ids: string[]) => ids.map((id) => STORIES_REAL_TOPICS.find((topic) => topic.id === id)!);

export const STORIES_REAL_SECTIONS: FamilySection[] = [
  { id: "soc-repent", title: "التوبة وخشية الله والصدق", description: "قصص من بني إسرائيل عن باب التوبة وخشية الله والدعاء بصالح العمل.", topics: byId(["killer99", "fear-fire", "cave"]) },
  { id: "soc-money", title: "الأمانة والدين والمعاملات", description: "قصص عن الوفاء بالدين والأمانة في البيع والتيسير على المعسر.", topics: byId(["thousand-dinar", "gold-jar", "easy-debtor"]) },
  { id: "soc-mercy", title: "الرحمة والشكر والكرم", description: "قصص عن الرحمة بالحيوان وشكر النعمة وإكرام الضيف.", topics: byId(["dog-water", "three-israel", "guest-ansari"]) },
];
