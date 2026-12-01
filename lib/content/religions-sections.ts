import type { FamilySection } from "./family-data";
import { RELIGIONS_TOPICS } from "./religions-data";

const byId = (ids: string[]) => ids.map((id) => RELIGIONS_TOPICS.find((topic) => topic.id === id)!);

export const RELIGIONS_SECTIONS: FamilySection[] = [
  { id: "rel-quran", title: "ملل مذكورة في القرآن", description: "اليهود والنصارى والصابئون والمجوس كما عرفهم ابن كثير، مع الخلاف المسمى بين المفسرين.", topics: byId(["jews", "christians", "sabians", "religions-in-quran"]) },
  { id: "rel-nations", title: "ديانات الأمم عند ابن النديم", description: "السمنية والهند والصين كما وصفها ابن النديم في الفهرست، وصفًا ثقافيًا محايدًا.", topics: byId(["samani", "hind-religions", "budda", "china"]) },
];
