import { CHILDREN_TOPICS, SPOUSES_TOPICS } from "./family-life-data";
import { INHERITANCE_TOPICS } from "./family-society-data";
import { SOCIAL_TOPICS } from "./social-data";
import { SOCIAL2_TOPICS } from "./social2-data";
import { KIDSMONEY_TOPICS } from "./kidsmoney-data";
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
  {
    id: "inheritance",
    title: "المواريث وحقوق الورثة",
    description: "حق البنات والنساء والصغار في الميراث، ومال اليتيم، وحدود الله في القسمة.",
    topics: INHERITANCE_TOPICS,
  },
  {
    id: "social",
    title: "الجيران والزملاء والمجتمع",
    description: "الخصوصية والابتزاز، وحقوق الجيران، والسخرية بين الزملاء، والغناء والموسيقى، والصبر، وواجب الأسرة تجاه الأولاد، والشائعات، والسير المخالف وحق الطريق، وحماية البيئة، والمال العام، والعمل التطوعي، وإماطة الأذى عن الطريق.",
    topics: [...SOCIAL_TOPICS, ...SOCIAL2_TOPICS],
  },
  {
    id: "kids-money",
    title: "مصروفي وأنا صغير",
    description: "التصدق من المصروف، والصرف بحساب والحوش، والكسب من شغل اليد، ورد الدين لأصحابه.",
    topics: KIDSMONEY_TOPICS,
  },
];
