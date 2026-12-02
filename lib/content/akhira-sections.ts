import type { FamilySection } from "./family-data";
import { AKHIRA_TOPICS } from "./akhira-data";

const byId = (ids: string[]) => ids.map((id) => AKHIRA_TOPICS.find((topic) => topic.id === id)!);

export const AKHIRA_SECTIONS: FamilySection[] = [
  {
    id: "akhira-hisab-sec",
    title: "من البعث إلى الحساب",
    description: "النفخ في الصور والبعث والحشر وأهوال الموقف وظل العرش والعرض والحساب والقصاص بين العباد، من القرآن وصحيحي البخاري ومسلم.",
    topics: byId(["akhira-baath", "akhira-mawqif", "akhira-hisab", "akhira-qisas"]),
  },
  {
    id: "akhira-najat-sec",
    title: "الحوض والصراط والشفاعة والجنة",
    description: "حوض النبي صلى الله عليه وسلم والصراط والشفاعة والجنة والنار والخلود ورؤية المؤمنين ربهم، كل درس في فصول واضحة.",
    topics: byId(["akhira-hawd", "akhira-sirat", "akhira-shafaa", "akhira-jannah-nar", "akhira-ruya"]),
  },
];
