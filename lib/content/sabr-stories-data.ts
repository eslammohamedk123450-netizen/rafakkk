// قصص الصبر مرتبة بالشعور: لا تحتوي هذه الوحدة نصوصًا جديدة، بل روابط لقصص موجودة
// تُفتح من مكانها الأصلي (شاشة القصص الواقعية)، مرتبة بحسب ما يمر به المستخدم من شعور.
export const SABR_STORIES_ROUTE = "/stories-real";

export type SabrStoryRef = { section: string; topic: string };

export type SabrFeelingGroup = {
  id: string;
  icon: string;
  title: { ar: string; en: string };
  hint: { ar: string; en: string };
  stories: SabrStoryRef[];
};

export const SABR_STORY_GROUPS: SabrFeelingGroup[] = [
  {
    id: "sabr-hamm",
    icon: "weather-cloudy",
    title: { ar: "عند الهم والكرب", en: "In worry and distress" },
    hint: { ar: "قصص من ضاقت عليهم الدنيا ففرج الله عنهم", en: "Stories of people the world closed in on, then Allah relieved them" },
    stories: [
      { section: "soc-repent", topic: "cave" },
      { section: "soc-repent", topic: "fear-fire" },
    ],
  },
  {
    id: "sabr-balaa",
    icon: "bandage",
    title: { ar: "عند الحزن والبلاء", en: "In grief and hardship" },
    hint: { ar: "قصص المصاب الذي صبر فكان له الأجر", en: "Stories of the afflicted who were patient and earned the reward" },
    stories: [
      { section: "soc-character", topic: "wounded-man" },
      { section: "soc-wonders", topic: "jurayj" },
      { section: "soc-mercy", topic: "three-israel" },
    ],
  },
  {
    id: "sabr-rizq",
    icon: "hand-coin-outline",
    title: { ar: "عند ضيق الرزق والدَّين", en: "When provision is tight and debt weighs" },
    hint: { ar: "قصص الوفاء والأمانة والإيثار مع القلة", en: "Stories of honesty, loyalty, and giving while in need" },
    stories: [
      { section: "soc-money", topic: "thousand-dinar" },
      { section: "soc-money", topic: "easy-debtor" },
      { section: "soc-money", topic: "gold-jar" },
      { section: "soc-mercy", topic: "guest-ansari" },
    ],
  },
  {
    id: "sabr-tawba",
    icon: "hand-heart-outline",
    title: { ar: "عند الذنب والرجوع", en: "After a slip, on the way back" },
    hint: { ar: "قصص من رجعوا إلى الله مهما عظم الذنب", en: "Stories of those who returned to Allah, however great the sin" },
    stories: [
      { section: "soc-repent", topic: "killer99" },
      { section: "soc-character", topic: "jesus-thief" },
    ],
  },
];
