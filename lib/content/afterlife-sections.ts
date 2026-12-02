import type { FamilySection } from "./family-data";
import { AFTERLIFE_TOPICS } from "./afterlife-data";

const byId = (ids: string[]) => ids.map((id) => AFTERLIFE_TOPICS.find((topic) => topic.id === id)!);

export const AFTERLIFE_SECTIONS: FamilySection[] = [
  {
    id: "janaiz",
    title: "أحكام الجنائز",
    description: "الاحتضار وتلقين المحتضر والغسل والتكفين والصلاة والدفن والتعزية وحدود الحزن وما ينفع الميت وقراءة القرآن عليهم وإهداء ثوابها لهم والصلاة على الغائب ونقل الميت، من فتاوى دار الإفتاء المصرية.",
    topics: byId(["ihtidar", "ghusl-kafan", "janaza-prayer", "adab-janaza", "dafn", "condolence", "condolence-food", "ihdad", "grave-visit", "benefit-dead", "quran-ala-mawta", "salat-ghaib", "naql-mayt"]),
  },
  {
    id: "barzakh",
    title: "الموت والقبر والآخرة",
    description: "الموت والبرزخ والميزان من القرآن والسنة الصحيحة وتفسير ابن كثير.",
    topics: byId(["death-truth", "grave-life", "mizan"]),
  },
  {
    id: "hearts",
    title: "أحوال القلب",
    description: "التوبة والتوكل والشكر والإخلاص وذكر الله.",
    topics: byId(["tawba", "tawakkul", "shukr", "ikhlas", "dhikr"]),
  },
];
