import type { FamilySection } from "./family-data";
import { ADAB_TOPICS } from "./adab-data";

const byId = (ids: string[]) => ids.map((id) => ADAB_TOPICS.find((topic) => topic.id === id)!);

export const ADAB_SECTIONS: FamilySection[] = [
  { id: "adab-food", title: "الطعام والشراب", description: "آداب الأكل والشرب كما علّمها النبي صلى الله عليه وسلم.", topics: byId(["adab-eating", "adab-drinking"]) },
  { id: "adab-sleep", title: "النوم والاستيقاظ", description: "ما يفعله الإنسان قبل أن ينام وعند أن يستيقظ.", topics: byId(["adab-sleep"]) },
];
