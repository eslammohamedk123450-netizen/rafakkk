import { CHILDREN_TOPICS, SPOUSES_TOPICS } from "./family-life-data";
import { INHERITANCE_TOPICS } from "./family-society-data";
import { SOCIAL_TOPICS } from "./social-data";
import { SOCIAL2_TOPICS } from "./social2-data";
import { KIDSMONEY_TOPICS } from "./kidsmoney-data";
import { WORK_TOPICS } from "./work-data";
import { ELDERS_TOPICS } from "./elders-data";
import { KIDS_TOPICS } from "./kids-data";
import { WOMEN_TOPICS } from "./women-data";
import { RELATIVES_TOPICS } from "./family-relatives-data";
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
    description: "تذكير بمعاني المودة والرحمة والاحترام والتعاون والحقوق المتقابلة في الحياة المشتركة، والأمر بالصلاة في البيت.",
    topics: SPOUSES_TOPICS,
  },
  {
    id: "children",
    title: "تربية الأبناء",
    description: "معانٍ تربوية تساعد على بناء الإيمان والخلق والرفق داخل البيت.",
    topics: CHILDREN_TOPICS,
  },
  {
    id: "relatives",
    title: "علاقات أسرية خاصة",
    description: "الأصهار وأهل الزوجين وحدود التدخل بينهم وسكن الزوجية وحدود إقامة الأهل فيها، ومعها المراهقون وخلافات الإخوة. تتصل بقسمي حسن العشرة بين الزوجين وتربية الأبناء.",
    topics: RELATIVES_TOPICS,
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
    description: "الخصوصية والابتزاز، والغناء والموسيقى، وواجب الأسرة تجاه الأولاد، والشائعات، والسير المخالف وحق الطريق، وحماية البيئة، والمال العام، والعمل التطوعي، وإماطة الأذى عن الطريق.",
    topics: [...SOCIAL_TOPICS, ...SOCIAL2_TOPICS],
  },
  {
    id: "kids-money",
    title: "مصروفي وأنا صغير",
    description: "التصدق من المصروف، والصرف بحساب والحوش، والكسب من شغل اليد، ورد الدين لأصحابه.",
    topics: KIDSMONEY_TOPICS,
  },
  {
    id: "work-ethics",
    title: "أخلاقيات العمل والمهن",
    description: "الأمانة وعدم الإهمال، والعلاقة بين العامل وصاحب العمل، والصدق في الحضور، والرشوة والهدية، والغش، وطلب الرزق الحلال.",
    topics: WORK_TOPICS,
  },
  {
    id: "elderly",
    title: "كبار السن ورعاية الوالدين",
    description: "بر الوالدين في الكبر، ورعايتهما وحدود الطاعة، ودور رعاية المسنين، والرفق بهما في المرض.",
    topics: ELDERS_TOPICS,
  },
  {
    id: "kids-adab",
    title: "الصلاة والخلق وأنا صغير",
    description: "دروس سهلة للصغار: الصلاة والوضوء والأذكار، والصدق وبر الوالدين، وحسن الخلق مع الأصدقاء، والنظافة والرحمة بالحيوان والشكر.",
    topics: KIDS_TOPICS,
  },
  {
    id: "women-fiqh",
    title: "أحكام تخص المرأة",
    description: "أساسيات أحكام الحيض وقضاء الصوم، والحجاب، والنفاس ومدته وأحكامه، وصلاة المرأة في بيتها والمسجد وذهابها إليه وإمامتها للنساء ووقوفها خلف زوجها. وللخلع درس مفصل في قسم الطلاق، ولاختيار الزوج ورضا الفتاة درس في قسم الزواج.",
    topics: WOMEN_TOPICS,
  },
];
