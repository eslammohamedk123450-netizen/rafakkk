import type { FamilySection } from "./family-data";
import { SEASONS_TOPICS } from "./seasons-data";

const byId = (ids: string[]) => ids.map((id) => SEASONS_TOPICS.find((topic) => topic.id === id)!);

export const SEASONS_SECTIONS: FamilySection[] = [
  {
    id: "seasons-hijri",
    title: "شهور الهجرة ومواسم الطاعة",
    description: "المحرم وعاشوراء ورجب وشعبان ورمضان وليلة القدر والعشر الأواخر، دروس مفصلة بفصول.",
    topics: byId(["seasons-muharram", "seasons-rajab", "seasons-shaaban", "seasons-ramadan-qadr", "seasons-last-ten"]),
  },
  {
    id: "seasons-hajj-months",
    title: "ذو الحجة وشوال والأشهر الحرم",
    description: "عشر ذي الحجة ويوم عرفة والأضحى وأيام التشريق وست شوال والأشهر الحرم.",
    topics: byId(["seasons-dhulhijja-arafah", "seasons-adha-tashriq", "seasons-shawwal", "seasons-haram-months"]),
  },
  {
    id: "seasons-weekly",
    title: "عبادات متكررة وبرنامج السنة",
    description: "الأيام البيض والاثنين والخميس، وكيف تعد برنامجك للطاعة على مدار السنة.",
    topics: byId(["seasons-white-days", "seasons-mon-thu", "seasons-year-plan"]),
  },
];
