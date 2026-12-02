// خط السيرة الزمني: أحداث السيرة من المولد إلى الوفاة بتواريخ هجرية تقريبية.
// التواريخ والأحداث من الفصول في السيرة لابن كثير والبداية والنهاية لابن كثير،
// وهي نفسها المبنية عليها دروس قسمي السيرة، وكل حدث يفتح درسه في شاشة السيرة.

export type SeerahTimelineEvent = {
  id: string;
  date: string;
  title: string;
  description: string;
  section: string;
  topic: string;
};

export const SEERAH_TIMELINE: SeerahTimelineEvent[] = [
  {
    id: "tl-mawlid",
    date: "عام الفيل، قبل الهجرة بنحو ثلاث وخمسين سنة",
    title: "المولد",
    description: "ولد صلى الله عليه وسلم بمكة في عام الفيل، ونشأ يتيما في كفالة جده ثم عمه أبي طالب.",
    section: "seerah-makki",
    topic: "seerah-mawlid",
  },
  {
    id: "tl-bathah",
    date: "على رأس أربعين سنة، قبل الهجرة بثلاث عشرة سنة",
    title: "البعثة وبدء الوحي",
    description: "نزل الوحي عليه في غار حراء، فبدأت الدعوة في مكة سرا ثم جهرا.",
    section: "seerah-makki",
    topic: "seerah-dawah",
  },
  {
    id: "tl-hisar",
    date: "قبل الهجرة بنحو ثلاث سنين",
    title: "الحصار في الشعب وطريق المدينة",
    description: "حاصرت قريش بني هاشم في الشعب سنين، ثم كانت البيعتان والإسراء والهجرة إلى المدينة.",
    section: "seerah-makki",
    topic: "seerah-hisab",
  },
  {
    id: "tl-hijrah",
    date: "السنة الأولى من الهجرة",
    title: "الهجرة وبناء المدينة",
    description: "هاجر صلى الله عليه وسلم إلى المدينة، فبنى المسجد وآخى بين المهاجرين والأنصار ووثق بين أهلها.",
    section: "seerah-madani",
    topic: "seerah-hijrah",
  },
  {
    id: "tl-badr",
    date: "رمضان، السنة الثانية من الهجرة",
    title: "بدر الكبرى",
    description: "أول لقاء كبير مع قريش، نصر الله فيه المسلمين وهم قليل.",
    section: "seerah-madani",
    topic: "seerah-badr",
  },
  {
    id: "tl-uhud",
    date: "شوال، السنة الثالثة من الهجرة",
    title: "أحد",
    description: "يوم ابتلي فيه المسلمون بعد بدر، وكانت فيه الدروس والثبات.",
    section: "seerah-madani",
    topic: "seerah-uhud",
  },
  {
    id: "tl-khandaq",
    date: "شوال، السنة الخامسة من الهجرة",
    title: "الخندق والأحزاب",
    description: "تحالفت الأحزاب على المدينة، فحفر المسلمون الخندق وصمدوا حتى ردهم الله.",
    section: "seerah-madani",
    topic: "seerah-khandaq",
  },
  {
    id: "tl-hudaybiyyah",
    date: "ذو القعدة، السنة السادسة من الهجرة",
    title: "صلح الحديبية",
    description: "خرج معتمرا فصده المشركون، فكان صلح الحديبية الذي سماه الله فتحا مبينا.",
    section: "seerah-madani",
    topic: "seerah-hudaybiyyah",
  },
  {
    id: "tl-kutub",
    date: "بعد الحديبية، السنة السادسة والسابعة",
    title: "الكتب إلى الملوك",
    description: "بعث رسله بكتبه إلى هرقل وكسرى والمقوقس وغيرهم يدعوهم إلى الإسلام.",
    section: "seerah-madani",
    topic: "seerah-kutub",
  },
  {
    id: "tl-khaybar",
    date: "السنة السابعة من الهجرة",
    title: "فتح خيبر",
    description: "فتح الله حصون خيبر بعد الحديبية، وكان فيها معاهدة أهلها على الأرض والشقاص.",
    section: "seerah-madani",
    topic: "seerah-khaybar",
  },
  {
    id: "tl-fath",
    date: "رمضان، السنة الثامنة من الهجرة",
    title: "فتح مكة",
    description: "نقضت قريش الصلح، ففتح صلى الله عليه وسلم مكة ودخلها بشرا وعفا عن أهلها.",
    section: "seerah-madani",
    topic: "seerah-fath-makkah",
  },
  {
    id: "tl-hunayn",
    date: "شوال، السنة الثامنة من الهجرة",
    title: "حنين",
    description: "يوم أعجبت المسلمين كثرتهم فابتلوا، ثم ثبت الله نبيه ومن معه.",
    section: "seerah-madani",
    topic: "seerah-hunayn",
  },
  {
    id: "tl-ibrahim",
    date: "ولد سنة ثمان ومات سنة عشر",
    title: "إبراهيم وكسوف الشمس",
    description: "ولد ابنه إبراهيم ففرح به، ثم مات صغيرا فبكى عليه وأنكر نسبة كسوف الشمس لموته.",
    section: "seerah-madani",
    topic: "seerah-ahl-bayt",
  },
  {
    id: "tl-tabuk",
    date: "رجب، السنة التاسعة من الهجرة",
    title: "تبوك",
    description: "آخر غزواته، خرج فيها في العسرة إلى تبوك فلم يلق عدوا وعقد الصلح مع أهل الثغور.",
    section: "seerah-madani",
    topic: "seerah-tabuk",
  },
  {
    id: "tl-wufud",
    date: "السنة التاسعة من الهجرة",
    title: "عام الوفود",
    description: "بعد فتح مكة وتبوك قصدته وفود العرب من كل مكان، فدخل الناس في دين الله أفواجا.",
    section: "seerah-madani",
    topic: "seerah-wufud",
  },
  {
    id: "tl-hajj",
    date: "ذو الحجة، السنة العاشرة من الهجرة",
    title: "حجة الوداع",
    description: "حج صلى الله عليه وسلم حجة واحدة، فخطب الناس بعرفة وقال: ألا هل بلغت؟",
    section: "seerah-madani",
    topic: "seerah-hajj-wadaa",
  },
  {
    id: "tl-wafat",
    date: "ربيع الأول، السنة الحادية عشرة من الهجرة",
    title: "الوفاة",
    description: "مرض في ربيع الأول فمرض في بيت عائشة، وقبض ضحى يوم الاثنين وعمره ثلاث وستون سنة.",
    section: "seerah-madani",
    topic: "seerah-wafat",
  },
];
