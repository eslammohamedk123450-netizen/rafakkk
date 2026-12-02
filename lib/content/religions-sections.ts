import type { FamilySection } from "./family-data";
import { RELIGIONS_TOPICS } from "./religions-data";
import { RELIGIONS_LECTURES } from "./religions-lectures";
import { RELIGIONS_LECTURES_2 } from "./religions-lectures-2";
import { RELIGIONS_LECTURES_3 } from "./religions-lectures-3";
import { RELIGIONS_LECTURES_4 } from "./religions-lectures-4";
import { RELIGIONS_LECTURES_5 } from "./religions-lectures-5";
import { RELIGIONS_LECTURES_6 } from "./religions-lectures-6";
import { RELIGIONS_LECTURES_7 } from "./religions-lectures-7";

const byId = (ids: string[]) => ids.map((id) => RELIGIONS_TOPICS.find((topic) => topic.id === id)!);

export const RELIGIONS_SECTIONS: FamilySection[] = [
  { id: "rel-quran", title: "ملل مذكورة في القرآن", description: "اليهود والنصارى والصابئون والمجوس كما عرفهم ابن كثير، مع الخلاف المسمى بين المفسرين.", topics: byId(["jews", "christians", "sabians", "religions-in-quran"]) },
  { id: "rel-nations", title: "ديانات الأمم عند ابن النديم", description: "السمنية والهند والصين كما وصفها ابن النديم في الفهرست، وصفًا ثقافيًا محايدًا.", topics: byId(["samani", "hind-religions", "budda", "china"]) },
  { id: "rel-lectures", title: "دروس في فصول", description: "دروس مقسّمة إلى فصول من كتاب الملل والنحل للشهرستاني، تعرض أقوال الفرق والملل كما وصفها دون حكم من عندنا.", topics: [...RELIGIONS_LECTURES, ...RELIGIONS_LECTURES_2, ...RELIGIONS_LECTURES_3, ...RELIGIONS_LECTURES_4, ...RELIGIONS_LECTURES_5, ...RELIGIONS_LECTURES_6, ...RELIGIONS_LECTURES_7] },
];
