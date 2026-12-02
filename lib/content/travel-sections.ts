import type { FamilySection } from "./family-data";
import { TRAVEL_TOPICS } from "./travel-data";

const byId = (ids: string[]) => ids.map((id) => TRAVEL_TOPICS.find((topic) => topic.id === id)!);

export const TRAVEL_SECTIONS: FamilySection[] = [
  {
    id: "travel-ibadat-sec",
    title: "العبادات في السفر",
    description: "قصر الصلاة وجمعها، والصلاة في الطيارة والقطر، وصيام المسافر، والقبلة والأوقات في بلد غريب.",
    topics: byId(["travel-qasr", "travel-wasail", "travel-sawm", "travel-qibla"]),
  },
  {
    id: "travel-maal-sec",
    title: "الجمعة والزكاة والأضحية",
    description: "الجمعة والعيد للمسافر والمغترب، وزكاة المغترب، والأضحية والعقيقة للمسافر.",
    topics: byId(["travel-jumua", "travel-zakat", "travel-udhiya"]),
  },
  {
    id: "travel-ghurba-sec",
    title: "الإقامة والمال وآداب الغربة",
    description: "الإقامة في بلد غير مسلم، والمال وشراء البيوت بالتقسيط، وصلة الأهل وتربية الأولاد وحسن الجوار.",
    topics: byId(["travel-iqama", "travel-mal", "travel-adab"]),
  },
];
