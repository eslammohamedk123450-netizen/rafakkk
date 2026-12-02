import type { FamilySection } from "./family-data";
import { TECH_TOPICS } from "./tech-data";

const byId = (ids: string[]) => ids.map((id) => TECH_TOPICS.find((topic) => topic.id === id)!);

export const TECH_SECTIONS: FamilySection[] = [
  {
    id: "tech-lisan-sec",
    title: "اللسان والخصوصية على الشاشة",
    description: "الغيبة والنميمة في التعليقات والمجموعات، ونشر تفاصيل الناس وأسرارهم، وحماية الحسابات وكلمات السر.",
    topics: byId(["tech-ghibah", "tech-nashr", "tech-hisabat"]),
  },
  {
    id: "tech-muhtawa-sec",
    title: "الصور والألعاب والمحتوى",
    description: "أدب الأسرة مع الكاميرا والفيديو، وضوابط الألعاب الإلكترونية في البيت، وغض البصر عن المحتوى المحرم وما يظهر بلا قصد.",
    topics: byId(["tech-tasweer", "tech-alaab", "tech-muharram"]),
  },
  {
    id: "tech-suluk-sec",
    title: "الأخبار والوقت والتعامل والرزق",
    description: "التحقق من الأخبار والشائعات، والوقت والإدمان على الهاتف، والتعامل مع الغرباء أونلاين، والصدق في الإعلانات والربح من الإنترنت.",
    topics: byId(["tech-shaiat", "tech-waqt", "tech-ghurabaa", "tech-i3lanat"]),
  },
];
