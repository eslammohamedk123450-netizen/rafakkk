import type { FamilySection } from "./family-data";
import { STATES_TOPICS } from "./states-data";

const byId = (ids: string[]) => ids.map((id) => STATES_TOPICS.find((topic) => topic.id === id)!);

export const STATES_SECTIONS: FamilySection[] = [
  { id: "states-early", title: "الدول الكبرى في العصر الأول", description: "الدولة الأموية والعباسية والفاطمية، من الشام إلى بغداد إلى القاهرة.", topics: byId(["umayyad-state", "abbasid-state", "fatimid-state"]) },
  { id: "states-struggle", title: "السلاجقة والصليبيون والمغول", description: "السلاجقة والحروب الصليبية والدولة الأيوبية والمغول وعين جالوت.", topics: byId(["seljuk-state", "crusades-lecture", "ayyubid-state", "mongol-state"]) },
  { id: "states-late", title: "الدولة العثمانية", description: "من الإمارة الصغيرة إلى فتح القسطنطينية وعصر سليمان ثم الانكشارية ومعاهدة كارلوفيتس.", topics: byId(["ottoman-state"]) },
  { id: "states-andalus", title: "الأندلس: دولة بني أمية في الغرب", description: "من صقر قريش إلى خلافة قرطبة ودولة المنصور ثم ملوك الطوائف.", topics: byId(["andalus-umayyad-state"]) },
];
