import type { FamilySection } from "./family-data";
import { MARRIAGE_TOPICS } from "./marriage-data";

const pick = (ids: string[]) => MARRIAGE_TOPICS.filter((topic) => ids.includes(topic.id));

export const MARRIAGE_SECTIONS: FamilySection[] = [
  {
    id: "choose-partner",
    title: "اختيار شريك الحياة",
    description: "معيار الدين والخلق، والاستخارة، والنظر إلى المخطوبة، والكفاءة.",
    topics: pick(["partner-criteria", "istikhara", "nazar", "kafaa"]),
  },
  {
    id: "khitba",
    title: "الخطوبة وقراءة الفاتحة",
    description: "حدود الخاطب والمخطوبة، والثقة بين الخطيبين، وقراءة الفاتحة، ورضا البنت والولي ورضا الأهل من الجهتين.",
    topics: pick(["khitba-limits", "khitba-trust", "fatiha", "girl-guardian", "families-consent"]),
  },
  {
    id: "contract",
    title: "كتب الكتاب والزفاف",
    description: "حدود الطرفين بعد العقد وقبل الزفاف، ووليمة العرس.",
    topics: pick(["contract-limits", "walima"]),
  },
  {
    id: "mahr",
    title: "المهر",
    description: "من يحدده ولمن هو، وأشكاله، وبدائل الشبكة، والتيسير فيه، وقائمة العفش.",
    topics: pick(["mahr-basics", "mahr-forms", "shabka-alternatives", "mahr-ease", "qaima"]),
  },
  {
    id: "married-life",
    title: "الحياة الزوجية",
    description: "الحقوق المتبادلة بين الزوجين، وعلاج الخلاف والنشوز، وتعدد الزوجات وشروطه. وللطلاق وأحكامه قسم مفصل مستقل.",
    topics: pick(["spouses-rights", "nushuz-shiqaq", "m-taaddud"]),
  },
  {
    id: "marriage-rulings",
    title: "أحكام العقد والنفقة",
    description: "الإشهاد في عقد الزواج، ونفقة الزوجة وما تشمله. ولعدة المطلقة دروس في قسم الطلاق والخلع والعدة.",
    topics: pick(["m-witness", "m-nafaqa"]),
  },
];
