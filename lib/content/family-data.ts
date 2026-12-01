import { CHILDREN_TOPICS, SPOUSES_TOPICS } from "./family-life-data";
import { PARENT_TOPICS, type FamilyTopic } from "./family-parents-data";

export type FamilySection = {
  id: string;
  title: string;
  description: string;
  topics?: FamilyTopic[];
};

export const FAMILY_SECTIONS: FamilySection[] = [
  {
    id: "spouses",
    title: "حسن العشرة بين الزوجين",
    description: "تذكير بمعاني المودة والرحمة والاحترام والتعاون في الحياة المشتركة.",
    topics: SPOUSES_TOPICS,
  },
  {
    id: "children",
    title: "تربية الأبناء",
    description: "معانٍ تربوية تساعد على بناء الإيمان والخلق والرفق داخل البيت.",
    topics: CHILDREN_TOPICS,
  },
  {
    id: "parents",
    title: "بر الوالدين",
    description: "مكانة الوالدين، والإحسان إليهما، وصلة الرحم، والتحذير من العقوق.",
    topics: PARENT_TOPICS,
  },
];
