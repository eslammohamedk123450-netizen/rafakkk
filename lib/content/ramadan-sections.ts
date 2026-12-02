import type { FamilySection } from "./family-data";
import { RAMADAN_TOPICS } from "./ramadan-data";
import { RAMADAN_FIQH_TOPICS } from "./ramadan-fiqh-data";

const byId = (ids: string[]) => ids.map((id) => RAMADAN_TOPICS.find((topic) => topic.id === id)!);

export const RAMADAN_SECTIONS: FamilySection[] = [
  { id: "ram-sawm", title: "الصيام وأحكامه", description: "كيف تنوي وتصوم، وما يفطر، والمرض، وفطر المسافر، والقضاء والفدية، والسحور، وبخاخة الربو، والمضمضة، وذوق الطعام.", topics: byId(["niyyah", "mufattirat", "sick-traveler", "traveler", "traveler-start", "qada-fidya", "intentional", "suhoor", "siwak-fursha", "huqan", "tabarrud", "hayd", "hamil-murdi", "qay-balgham", "qatra-ayn", "hijama-dam", "dukhan", "bakhakh", "madmada", "baqaya", "balal", "imsak-time", "fadl-sawm"]) },
  { id: "ram-qiyam", title: "القيام وليلة القدر والاعتكاف", description: "التراويح، وختم القرآن، وليلة القدر، والاعتكاف.", topics: byId(["taraweeh", "qiyam-khatm", "qadr", "itikaf"]) },
  { id: "ram-eid", title: "زكاة الفطر والعيد", description: "زكاة الفطر، وصلاة العيد، وتكبير العيد، وسنن العيد.", topics: byId(["zakat-fitr", "eid-prayer", "takbeer", "eid-adab"]) },
  { id: "ram-adha", title: "الأضحية", description: "حكم الأضحية وشروطها ووقتها.", topics: byId(["udhiya-hukm", "udhiya-shurut"]) },
  { id: "ram-nafl", title: "صيام التطوع", description: "ستة من شوال، ويوم عرفة، وعاشوراء، والأيام البيض، والجمع مع نية القضاء.", topics: byId(["shawwal", "arafah", "ashura", "white-days", "nafl-qada", "jumua-sawm", "yaum-shakk", "shaaban-sawm", "sawm-dawud", "ithnayn-khamis"]) },
  { id: "ramadan-fiqh", title: "مسائل الصيام", description: "مسائل تفصيلية في الصيام من فتاوى دار الإفتاء المصرية مع بيان خلاف الفقهاء.", topics: RAMADAN_FIQH_TOPICS },
];
