// قبل أن تقدم: مواقف عملية يستعد لها المستخدم، وكل موقف يرشد إلى دروس موجودة في التطبيق يراجعها قبل أن يبدأ.
// لا محتوى شرعي جديد هنا؛ القيمة في الترشيح والربط، وكل رابط يفتح درسًا موثقًا في قسمه الأصلي.
// يحرس الروابط tests/before-act.test.ts: كل رابط يشير إلى قسم وموضوع موجودين فعلًا في سجل الشاشات.
import { SCREENS } from "../search";

export type BeforeActLink = { route: string; sectionId: string; topicId: string };

export type BeforeActSituation = {
  id: string;
  title: string;
  intro: string;
  icon: string;
  links: BeforeActLink[];
};

export const BEFORE_ACT_SITUATIONS: BeforeActSituation[] = [
  {
    id: "before-prayer",
    title: "قبل أن تصلي",
    intro: "صفة الوضوء والصلاة وأخطاء شائعة ينبغي تجنبها.",
    icon: "human-handsup",
    links: [
      { route: "/tahara", sectionId: "tahara", topicId: "wudu-steps" },
      { route: "/tahara", sectionId: "prayer-adhkar", topicId: "pray-stand" },
      { route: "/prayer-detail", sectionId: "pd-mistakes", topicId: "tumanina" },
      { route: "/prayer-detail", sectionId: "pd-mistakes", topicId: "sahw-shak" },
    ],
  },
  {
    id: "before-travel",
    title: "قبل أن تسافر",
    intro: "القصر والجمع وصيام المسافر وآداب السفر.",
    icon: "airplane",
    links: [
      { route: "/travel", sectionId: "travel-ibadat-sec", topicId: "travel-qasr" },
      { route: "/prayer-detail", sectionId: "pd-travel", topicId: "qasr-bidaya" },
      { route: "/travel", sectionId: "travel-ibadat-sec", topicId: "travel-sawm" },
      { route: "/adab", sectionId: "adab-travel", topicId: "adab-travel" },
    ],
  },
  {
    id: "before-trade",
    title: "قبل أن تبيع أو تشتري",
    intro: "التقسيط والقروض ومكان العرف في المعاملات.",
    icon: "cart-outline",
    links: [
      { route: "/modern-money", sectionId: "modern-money", topicId: "installments" },
      { route: "/modern-money", sectionId: "modern-money", topicId: "loans" },
      { route: "/qawaid", sectionId: "qawaid", topicId: "ada-muhakkama" },
    ],
  },
  {
    id: "before-marriage",
    title: "قبل أن تتزوج",
    intro: "اختيار شريك الحياة والاستخارة والمهر والإشهاد.",
    icon: "ring",
    links: [
      { route: "/marriage", sectionId: "choose-partner", topicId: "partner-criteria" },
      { route: "/marriage", sectionId: "choose-partner", topicId: "istikhara" },
      { route: "/marriage", sectionId: "mahr", topicId: "mahr-basics" },
      { route: "/marriage", sectionId: "marriage-rulings", topicId: "m-witness" },
    ],
  },
  {
    id: "before-oath",
    title: "قبل أن تحلف أو تنذر",
    intro: "حكم اليمين وكفارتها والنذر والوفاء به.",
    icon: "hand-heart-outline",
    links: [
      { route: "/aiman", sectionId: "aiman", topicId: "hifz" },
      { route: "/aiman", sectionId: "aiman", topicId: "kaffara" },
      { route: "/aiman", sectionId: "aiman", topicId: "nathr" },
    ],
  },
  {
    id: "before-share",
    title: "قبل أن تنشر خبرًا",
    intro: "التثبت من الأخبار وحفظ اللسان على الإنترنت.",
    icon: "share-variant-outline",
    links: [
      { route: "/wasaya", sectionId: "hujurat", topicId: "hujurat-tathabbut" },
      { route: "/tech", sectionId: "tech-suluk-sec", topicId: "tech-shaiat" },
      { route: "/tech", sectionId: "tech-lisan-sec", topicId: "tech-ghibah" },
      { route: "/tongue", sectionId: "tongue", topicId: "gheeba" },
    ],
  },
  {
    id: "before-hajj",
    title: "قبل أن تحج أو تعتمر",
    intro: "شروط الحج وأركان العمرة ومواقيت الإحرام.",
    icon: "mosque",
    links: [
      { route: "/hajj", sectionId: "hajj-shurut", topicId: "istitaa" },
      { route: "/hajj", sectionId: "hajj-umra", topicId: "umra-arkan" },
      { route: "/hajj", sectionId: "hajj-ihram", topicId: "mawaqit" },
    ],
  },
  {
    id: "before-zakat",
    title: "قبل أن تخرج زكاة مالك",
    intro: "على من تجب الزكاة والنصاب والحول والمصارف.",
    icon: "cash-multiple",
    links: [
      { route: "/zakat", sectionId: "zakat-guide", topicId: "who" },
      { route: "/zakat", sectionId: "zakat-guide", topicId: "zakat-nisab" },
      { route: "/zakat", sectionId: "zakat-guide", topicId: "zakat-hawl" },
      { route: "/zakat", sectionId: "zakat-guide", topicId: "masarif" },
    ],
  },
  {
    id: "before-ramadan",
    title: "قبل أن يدخل رمضان",
    intro: "حكم الصيام والرخصة والفدية وآداب الصائم.",
    icon: "weather-night",
    links: [
      { route: "/siyam", sectionId: "siyam-hukm", topicId: "siyam-kutiba" },
      { route: "/siyam", sectionId: "siyam-hukm", topicId: "siyam-ayyam" },
      { route: "/siyam", sectionId: "siyam-fadl-adab", topicId: "siyam-adab" },
    ],
  },
  {
    id: "before-bank",
    title: "قبل أن تتعامل مع بنك",
    intro: "فوائد البنوك والشهادات والصناديق والقرض الحسن.",
    icon: "bank-outline",
    links: [
      { route: "/modern-money", sectionId: "modern-money", topicId: "bank-profit" },
      { route: "/modern-money", sectionId: "modern-money", topicId: "funds" },
      { route: "/modern-money", sectionId: "modern-money", topicId: "loans" },
    ],
  },
];

export type ResolvedBeforeActLink = BeforeActLink & { title: string; sectionTitle: string };

export function resolveBeforeActLink(link: BeforeActLink): ResolvedBeforeActLink | null {
  const screen = SCREENS.find((s) => s.route === link.route);
  const section = screen?.sections.find((s) => s.id === link.sectionId);
  const topic = section?.topics?.find((t) => t.id === link.topicId);
  if (!screen || !section || !topic) return null;
  return { ...link, title: topic.title, sectionTitle: section.title };
}
