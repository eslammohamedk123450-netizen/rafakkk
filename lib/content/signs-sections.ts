import type { FamilySection } from "./family-data";
import { SIGNS_TOPIC } from "./signs-data";
import { SIGNS_MORE_TOPICS } from "./signs-more-data";

const byId = (ids: string[]) => ids.map((id) => SIGNS_MORE_TOPICS.find((topic) => topic.id === id)!);

export const SIGNS_SECTIONS: FamilySection[] = [
  {
    id: "signs-hour",
    title: "علامات الساعة",
    description: "العلامات الصغرى والكبرى بالترتيب من أحاديث صحيح البخاري وصحيح مسلم، مع دروس مبسطة.",
    topics: [SIGNS_TOPIC],
  },
  {
    id: "signs-major",
    title: "العلامات الكبرى بالتفصيل",
    description: "الدجال ونزول عيسى والمهدي ويأجوج ومأجوج والخسوف الثلاثة والدخان والدابة، كل علامة في درس مستقل بفصول.",
    topics: byId(["signs-dajjal", "signs-isa", "signs-mahdi", "signs-yajuj", "signs-khusuf", "signs-dukhan", "signs-dabba"]),
  },
  {
    id: "signs-fitan-end",
    title: "الفتن وآخر الأحداث",
    description: "كيف نتصرف في زمن الفتن، وهدم الكعبة والريح الطيبة وجبل الذهب والنار التي تحشر الناس.",
    topics: byId(["signs-fitan", "signs-kaaba-wind", "signs-gold-fire"]),
  },
];
