import type { FamilySection } from "./family-data";
import { STORIES_REAL_TOPICS } from "./stories-real-data";

const byId = (ids: string[]) => ids.map((id) => STORIES_REAL_TOPICS.find((topic) => topic.id === id)!);

export const STORIES_REAL_SECTIONS: FamilySection[] = [
  { id: "soc-repent", title: "التوبة وخشية الله والصدق", description: "قصص من بني إسرائيل عن باب التوبة وخشية الله والدعاء بصالح العمل.", topics: byId(["killer99", "fear-fire", "cave"]) },
  { id: "soc-money", title: "الأمانة والدين والمعاملات", description: "قصص عن الوفاء بالدين والأمانة في البيع والتيسير على المعسر.", topics: byId(["thousand-dinar", "gold-jar", "easy-debtor"]) },
  { id: "soc-mercy", title: "الرحمة والشكر والكرم", description: "قصص عن الرحمة بالحيوان وشكر النعمة وإكرام الضيف.", topics: byId(["dog-water", "three-israel", "guest-ansari"]) },
  { id: "soc-wonders", title: "عجائب وقعت وأخبر بها الصادق", description: "قصص آيات وكرامات وقعت لأقوام قبلنا كما أخبر النبي صلى الله عليه وسلم.", topics: byId(["talking-cow", "jurayj", "moses-stone"]) },
  { id: "soc-character", title: "سجايا وأخلاق وعبر", description: "قصص في الصبر عند البلاء والاستثناء وعدم احتقار العمل الصغير وتصديق الحق.", topics: byId(["thorn-branch", "solomon-exception", "jesus-thief", "wounded-man"]) },
];
