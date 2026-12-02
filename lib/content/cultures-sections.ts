import type { FamilySection } from "./family-data";
import { CULTURES_TOPICS } from "./cultures-data";

const byId = (ids: string[]) => ids.map((id) => CULTURES_TOPICS.find((topic) => topic.id === id)!);

export const CULTURES_SECTIONS: FamilySection[] = [
  { id: "cul-centers", title: "مراكز العلم في الحضارات", description: "بغداد وقرطبة ودمشق والقاهرة وفارس والروم، وكيف ازدهر العلم عند كل حضارة.", topics: byId(["baghdad", "cordoba", "qayrawan", "cairo-mamluk", "damascus", "samarkand-bukhara", "fez-marrakesh", "makkah-madinah", "jerusalem-city", "nishapur", "basra", "kufa", "aleppo", "istanbul-ottoman", "persians-romans", "persia-science", "greeks-rome", "translation", "non-arab-scholars"]) },
  { id: "cul-states", title: "دول إسلامية عبر التاريخ", description: "الدولة الأموية وغيرها: قيام الدول واتساعها وسقوطها بقصص واضحة في فصول.", topics: byId(["rashidun-state", "umayyad-state", "abbasid-state", "ayyubid-state", "zangid-state", "andalus-state", "murabit-muwahhid", "khwarazm-state"]) },
  { id: "cul-scholars", title: "علماء الأمم ودروس منهم", description: "الخوارزمي وابن الهيثم وابن سينا والرازي وجالينوس والحارث بن كلدة وغيرهم.", topics: byId(["khwarizmi", "ibn-haytham", "ibn-sina-rushd", "razi-zuhr", "galen", "galen-wisdom", "ptolemy-euclid", "harith", "bukhtishu"]) },
  { id: "cul-compare", title: "مقارنات بين الثقافات", description: "البداوة والحضارة، وتقليد الغالب، والقرية والمدينة في طلب العلم.", topics: byId(["badawa-hadara", "mughlub", "village-city"]) },
];
