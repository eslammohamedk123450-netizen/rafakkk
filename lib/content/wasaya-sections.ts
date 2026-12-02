import type { FamilySection } from "./family-data";
import { NABI_SECTIONS } from "./wasaya-nabi-data";
import { ANAM_TOPICS, FURQAN_TOPICS, HUJURAT_TOPICS, ISRA_TOPICS, LUQMAN_TOPICS } from "./wasaya-data";

export const WASAYA_SECTIONS: FamilySection[] = [
  { id: "luqman", title: "وصايا لقمان", description: "وصايا لقمان الحكيم لابنه كما في سورة لقمان.", topics: LUQMAN_TOPICS },
  { id: "anam", title: "وصايا الأنعام", description: "الوصايا التي في الآيات ١٥١ إلى ١٥٣ من سورة الأنعام.", topics: ANAM_TOPICS },
  { id: "isra", title: "وصايا الإسراء", description: "الأوامر والنواهي الأخلاقية في الآيات ٢٣ إلى ٣٧ من سورة الإسراء.", topics: ISRA_TOPICS },
  { id: "hujurat", title: "آداب سورة الحجرات", description: "آداب التعامل بين الناس في سورة الحجرات.", topics: HUJURAT_TOPICS },
  { id: "furqan", title: "صفات عباد الرحمن", description: "وصايا سورة الفرقان في صفات عباد الرحمن، الآيات ٦٣ إلى ٧٧.", topics: FURQAN_TOPICS },
  ...NABI_SECTIONS,
];
