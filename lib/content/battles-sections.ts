import type { FamilySection } from "./family-data";
import { BATTLES_TOPICS } from "./battles-data";

const byId = (ids: string[]) => ids.map((id) => BATTLES_TOPICS.find((topic) => topic.id === id)!);

export const BATTLES_SECTIONS: FamilySection[] = [
  { id: "battles-prophetic", title: "من العهد النبوي", description: "مؤتة أول لقاء كبير مع الروم، وتبوك آخر الغزوات وجيش العسرة.", topics: byId(["mutah-battle", "tabuk-campaign"]) },
  { id: "battles-rashidun", title: "حروب الردة والفتوح الأولى", description: "اليمامة وحسم فتنة مسيلمة، والقادسية وكسر جيوش كسرى، واليرموك وفتح الشام، وفتح مصر.", topics: byId(["yamama-battle", "qadisiyya-battle", "yarmuk-battle", "misr-conquest"]) },
  { id: "battles-conquests", title: "الفتوح الكبرى", description: "فتح الأندلس في أقصى المغرب، وفتح القسطنطينية وسقوط عاصمة الروم.", topics: byId(["andalus-conquest", "qustantiniyya-conquest"]) },
  { id: "battles-defense", title: "في وجه الصليبيين والتتار", description: "حطين واستنقاذ بيت المقدس من الفرنج، وعين جالوت وكسر زحف التتار.", topics: byId(["hattin-battle", "jalut-battle"]) },
];
