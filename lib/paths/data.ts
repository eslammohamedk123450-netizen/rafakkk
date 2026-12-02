// المسارات التعليمية: خطط يومية (٧ و١٤ و٣٠ يومًا) تربط دروسًا موجودة في التطبيق بترتيب مدروس.
// لا يحتوي المسار على مادة دينية جديدة: كل يوم يفتح درسًا قائمًا من مكانه الأصلي، والعنوان يُقرأ من الدرس نفسه.

export type PathStep = { route: string; section: string; topic: string; en: string };
export type PathTheme = "new-muslim" | "prayer" | "family" | "kids-quran";
export type PathLength = 7 | 14 | 30;
export type LearningPath = { id: string; theme: PathTheme; days: PathLength; steps: PathStep[] };

export const PATH_THEMES: { id: PathTheme; icon: string; titleKey: "paths.theme.new-muslim" | "paths.theme.prayer" | "paths.theme.family" | "paths.theme.kids-quran"; hintKey: "paths.theme.new-muslim.hint" | "paths.theme.prayer.hint" | "paths.theme.family.hint" | "paths.theme.kids-quran.hint" }[] = [
  { id: "new-muslim", icon: "star-crescent", titleKey: "paths.theme.new-muslim", hintKey: "paths.theme.new-muslim.hint" },
  { id: "prayer", icon: "mosque-outline", titleKey: "paths.theme.prayer", hintKey: "paths.theme.prayer.hint" },
  { id: "family", icon: "home-heart", titleKey: "paths.theme.family", hintKey: "paths.theme.family.hint" },
  { id: "kids-quran", icon: "teddy-bear", titleKey: "paths.theme.kids-quran", hintKey: "paths.theme.kids-quran.hint" },
];

export const PATH_LENGTHS: PathLength[] = [7, 14, 30];

// كل درس معرَّف بمفتاح «المسار:الموضوع»؛ الإنجليزية هنا عنوان الدرس فقط (نص الدرس يبقى كما هو في شاشته).
const L: Record<string, PathStep> = {};
function def(route: string, section: string, topic: string, en: string) {
  L[route + ":" + topic] = { route, section, topic, en };
}
// المسلم الجديد
def("/new-muslim", "new-muslim", "shahada-meaning", "The meaning of the two testimonies");
def("/new-muslim", "new-muslim", "shahada-say", "How to say the testimony and enter Islam");
def("/new-muslim", "new-muslim", "wudu-first", "Your first wudu, step by step");
def("/new-muslim", "new-muslim", "salah-first", "Your first practical prayer");
def("/new-muslim", "new-muslim", "pillars-five", "The five pillars made simple");
def("/new-muslim", "new-muslim", "learn-order", "What to learn first and what comes gradually");
def("/new-muslim", "new-muslim", "tahara-basics", "Purity basics: ghusl, tayammum and menstruation");
def("/new-muslim", "new-muslim", "fast-first", "Your first fast and first Ramadan");
def("/new-muslim", "new-muslim", "family-nonmuslim", "Dealing with non-Muslim family");
def("/new-muslim", "new-muslim", "learn-with-whom", "How to learn, and with whom");
def("/new-muslim", "new-muslim", "shy-questions", "Questions new Muslims feel shy to ask");
def("/new-muslim", "new-muslim", "mistakes-start", "Common mistakes at the start");
def("/new-muslim", "new-muslim", "istifta-where", "Where to ask for a fatwa, and whom to ask");
// أركان الإيمان
def("/arkan", "arkan-usul-sec", "arkan-sitta", "The six pillars of faith: the hadith of Jibril");
def("/arkan", "arkan-usul-sec", "arkan-tawhid", "Tawhid: God is One");
def("/arkan", "arkan-usul-sec", "arkan-malaika", "The angels");
def("/arkan", "arkan-usul-sec", "arkan-kutub", "The revealed books and the Quran");
def("/arkan", "arkan-usul-sec", "arkan-rusul", "The messengers and the seal of prophethood");
def("/arkan", "arkan-ghaybiyyat-sec", "arkan-yawm-akhir", "The Last Day");
def("/arkan", "arkan-ghaybiyyat-sec", "arkan-qadar", "Divine decree");
// الطهارة والصلاة
def("/tahara", "tahara", "wudu-steps", "Wudu step by step");
def("/tahara", "tahara", "wudu-breakers", "What breaks wudu, and what if you forget a step");
def("/tahara", "tahara", "ghusl", "Ghusl after janaba");
def("/tahara", "tahara", "tayammum", "Tayammum when water is not available");
def("/tahara", "tahara", "khuff-winter", "Wiping over socks in cold weather");
def("/tahara", "tahara", "najasa-ghasl", "Impurity on clothes or body");
def("/tahara", "tahara", "adab-khalaa", "Manners of the toilet and what is said");
def("/tahara", "prayer-adhkar", "pray-stand", "Standing, the opening supplication and humility");
def("/tahara", "prayer-adhkar", "pray-ruku", "Bowing and rising from it");
def("/tahara", "prayer-adhkar", "pray-sujud", "Prostration and sitting between prostrations");
def("/tahara", "prayer-adhkar", "pray-tashahhud", "The tashahhud and what comes before the salam");
def("/tahara", "prayer-adhkar", "missed-prayer", "A missed prayer, and starting to pray now");
def("/prayer-detail", "pd-mistakes", "sahw-shak", "Doubt in the rak'as and the prostration of forgetfulness");
def("/prayer-detail", "pd-mistakes", "tumanina", "Calm in prayer, without rushing");
def("/prayer-detail", "pd-mistakes", "shak-waqt", "Doubt that the prayer time has begun");
def("/prayer-detail", "pd-travel", "qasr", "Shortening the prayer when travelling");
def("/prayer-detail", "pd-travel", "jam", "Combining two prayers");
def("/prayer-detail", "pd-travel", "sick-prayer", "Prayer of the sick");
def("/prayer-detail", "pd-travel", "transport", "Praying on a train or plane");
def("/prayer-detail", "pd-group", "jamaa", "Congregational prayer and its ruling");
def("/prayer-detail", "pd-group", "masbooq", "Joining late and catching the rak'a");
def("/prayer-detail", "pd-group", "jumua", "Friday prayer: who catches it and who misses it");
def("/prayer-detail", "pd-group", "ghusl-jumua", "The Friday ghusl and its ruling");
def("/prayer-detail", "pd-sunan", "rawatib", "The regular Sunnah prayers");
def("/prayer-detail", "pd-sunan", "sujud-tilawa", "Prostration of recitation");
def("/prayer-detail", "pd-sunan", "makraoh-times", "Times when prayer is disliked");
def("/prayer-detail", "pd-sunan", "salat-al-duha", "The Duha prayer: ruling, time and place");
def("/prayer-detail", "pd-sunan", "eid-prayer", "Eid prayer: ruling, time and form");
def("/adab", "adab-mosque", "adab-mosque", "Manners of the mosque");
def("/adab", "adab-social", "adab-salam", "Manners of greeting");
def("/adab", "adab-food", "adab-eating", "Manners of eating");
// الأسرة
def("/family", "spouses", "spouses-kindness", "Affection and mercy");
def("/family", "spouses", "spouses-good-company", "Good conduct between spouses");
def("/family", "spouses", "spouses-closeness", "Spouses as garments for each other");
def("/family", "spouses", "spouses-family-prayer", "Supplication for the family");
def("/family", "spouses", "spouses-rights", "Rights for them like the duties upon them");
def("/family", "spouses", "spouses-salah-command", "Command your family to pray");
def("/marriage", "married-life", "spouses-rights", "Mutual rights of the spouses");
def("/marriage", "married-life", "nushuz-shiqaq", "Discord and how to settle a dispute");
def("/home-ethics", "home-ethics", "rifq", "Gentleness in dealing with others");
def("/home-ethics", "home-ethics", "taawun", "Cooperation at home");
def("/home-ethics", "home-ethics", "ghadab", "Controlling anger and forgiving");
def("/home-ethics", "home-ethics", "asrar", "Keeping the secrets of the home");
def("/home-ethics", "home-ethics", "karam", "Generosity and honouring guests");
def("/home-ethics", "home-ethics", "nazafa", "Cleanliness of self and home");
def("/home-ethics", "home-ethics", "infaq", "Spending on the family");
def("/family", "children", "children-guidance", "Caring for the household");
def("/family", "children", "children-faith", "Planting faith");
def("/family", "children", "children-prayer", "Encouraging children to pray");
def("/family", "children", "children-humility", "Humility and a gentle voice");
def("/family", "children", "children-duty", "Protect yourselves and your families");
def("/family", "children", "children-legacy", "Do not leave your children in need");
def("/childcare", "childcare", "rights", "The rights of the child in Islam");
def("/childcare", "childcare", "tarbiya", "Raising a child in faith");
def("/childcare", "childcare", "gifts", "Fairness between children in gifts");
def("/family", "parents", "rank", "The standing of kindness to parents");
def("/family", "parents", "mother", "The merit of the mother");
def("/family", "parents", "kindness", "Being good to them");
def("/family", "parents", "after", "Kindness after their death");
def("/family", "parents", "kin", "Keeping family ties");
def("/family", "parents", "warning", "Disobeying parents");
// قرآن الأطفال
def("/kids-worship", "kids-worship", "quran-hifz", "We memorise short surahs");
def("/kids-worship", "kids-worship", "quran-adab", "Manners of reciting the Quran");
def("/kids-worship", "kids-worship", "salah-kids", "We learn to pray");
def("/kids-worship", "kids-worship", "why-salah", "Why do we pray?");
def("/kids-worship", "kids-worship", "wudu-kids", "We learn wudu step by step");
def("/kids-worship", "kids-worship", "adhkar-kids", "Morning and evening adhkar");
def("/kids-worship", "kids-worship", "dua-kids", "Dua: how we ask God");
def("/kids-worship", "kids-worship", "mosque-adab", "Manners of the mosque");
def("/kids-worship", "kids-worship", "siyam-kids", "We practise fasting");
def("/kids-worship", "kids-worship", "sidq", "Truthfulness and trust");
def("/kids-worship", "kids-worship", "shukr", "We thank God for His blessings");
def("/kids-worship", "kids-worship", "rahm-kids", "Keeping family ties");
def("/family", "kids-adab", "k-prayer", "I learn to pray while young");
def("/family", "kids-adab", "k-wudu", "I learn wudu");
def("/family", "kids-adab", "k-parents", "I honour my parents");
def("/family", "kids-adab", "k-honesty", "I tell the truth");
def("/family", "kids-adab", "k-manners", "My good manners");
def("/family", "kids-adab", "k-thanks", "I thank God for His blessings");
def("/kids-stories", "kids-stories", "feel", "The elephant that came to destroy God's House");
def("/kids-stories", "kids-stories", "kahf", "The youths who slept in the cave");
def("/kids-stories", "kids-stories", "yunus", "Yunus and the whale");
def("/kids-stories", "kids-stories", "ant", "Sulayman and the ant");
def("/kids-stories", "kids-stories", "adam", "Adam errs, then repents");
def("/kids-stories", "kids-stories", "nuh", "Nuh and the great ark");
def("/kids-stories", "kids-stories", "ibrahim-nar", "The fire turns cool for Ibrahim");
def("/kids-stories", "kids-stories", "yusuf", "The dream of little Yusuf");
def("/kids-stories", "kids-stories", "musa-bahr", "Musa and the parted sea");
def("/kids-stories", "kids-stories", "dawud", "Dawud and Goliath");
def("/kids-stories", "kids-stories", "ayyub", "Ayyub the patient");
def("/kids-stories", "kids-stories", "luqman", "Luqman's advice to his son");

const keys = (list: string[]): PathStep[] =>
  list.map((k) => {
    const step = L[k];
    if (!step) throw new Error("Unknown path step: " + k);
    return step;
  });

const NM = (t: string) => "/new-muslim:" + t;
const AR = (t: string) => "/arkan:" + t;
const TH = (t: string) => "/tahara:" + t;
const PD = (t: string) => "/prayer-detail:" + t;
const FA = (t: string) => "/family:" + t;
const KW = (t: string) => "/kids-worship:" + t;
const KS = (t: string) => "/kids-stories:" + t;
const HE = (t: string) => "/home-ethics:" + t;

const NEW_MUSLIM_30 = [
  NM("shahada-meaning"), NM("shahada-say"), NM("wudu-first"), NM("salah-first"), NM("pillars-five"),
  NM("tahara-basics"), NM("learn-order"), NM("fast-first"), NM("family-nonmuslim"), NM("learn-with-whom"),
  NM("shy-questions"), NM("mistakes-start"), NM("istifta-where"),
  AR("arkan-sitta"), AR("arkan-tawhid"), AR("arkan-malaika"), AR("arkan-kutub"), AR("arkan-rusul"), AR("arkan-yawm-akhir"), AR("arkan-qadar"),
  TH("wudu-steps"), TH("wudu-breakers"), TH("ghusl"), TH("tayammum"), TH("adab-khalaa"),
  "/adab:adab-salam", "/adab:adab-eating", "/adab:adab-mosque",
  TH("pray-stand"), TH("pray-ruku"),
];
const NEW_MUSLIM_14 = [
  NM("shahada-meaning"), NM("shahada-say"), NM("wudu-first"), NM("salah-first"), NM("pillars-five"),
  NM("tahara-basics"), NM("learn-order"), NM("fast-first"), NM("learn-with-whom"), NM("family-nonmuslim"),
  NM("shy-questions"), NM("mistakes-start"), AR("arkan-sitta"), NM("istifta-where"),
];
const NEW_MUSLIM_7 = [
  NM("shahada-meaning"), NM("shahada-say"), NM("wudu-first"), NM("salah-first"), NM("pillars-five"),
  NM("tahara-basics"), NM("learn-order"),
];

const PRAYER_30 = [
  NM("wudu-first"), NM("salah-first"), TH("wudu-steps"), TH("wudu-breakers"), TH("najasa-ghasl"),
  TH("adab-khalaa"), TH("pray-stand"), TH("pray-ruku"), TH("pray-sujud"), TH("pray-tashahhud"),
  PD("tumanina"), TH("missed-prayer"), PD("sahw-shak"), PD("shak-waqt"), "/adab:adab-mosque",
  PD("jamaa"), PD("masbooq"), TH("ghusl"), TH("tayammum"), PD("rawatib"),
  PD("jumua"), PD("ghusl-jumua"), PD("salat-al-duha"), PD("makraoh-times"), PD("sujud-tilawa"),
  PD("qasr"), PD("jam"), PD("transport"), PD("sick-prayer"), PD("eid-prayer"),
];
const PRAYER_14 = [
  NM("wudu-first"), TH("wudu-steps"), TH("wudu-breakers"), NM("salah-first"), TH("pray-stand"),
  TH("pray-ruku"), TH("pray-sujud"), TH("pray-tashahhud"), PD("tumanina"), PD("sahw-shak"),
  TH("missed-prayer"), PD("jamaa"), PD("masbooq"), PD("jumua"),
];
const PRAYER_7 = [
  NM("wudu-first"), TH("wudu-steps"), NM("salah-first"), TH("pray-stand"), TH("pray-ruku"),
  TH("pray-sujud"), TH("pray-tashahhud"),
];

const FAMILY_30 = [
  FA("spouses-kindness"), FA("spouses-good-company"), FA("spouses-closeness"), FA("spouses-rights"), "/marriage:spouses-rights",
  "/marriage:nushuz-shiqaq", FA("spouses-family-prayer"), FA("spouses-salah-command"),
  HE("rifq"), HE("ghadab"), HE("taawun"), HE("asrar"), HE("karam"), HE("nazafa"), HE("infaq"),
  FA("children-guidance"), FA("children-faith"), FA("children-prayer"), FA("children-humility"), FA("children-duty"), FA("children-legacy"),
  "/childcare:rights", "/childcare:tarbiya", "/childcare:gifts",
  FA("rank"), FA("mother"), FA("kindness"), FA("after"), FA("kin"), FA("warning"),
];
const FAMILY_14 = [
  FA("spouses-kindness"), FA("spouses-good-company"), "/marriage:spouses-rights", HE("rifq"), HE("ghadab"),
  FA("children-guidance"), FA("children-faith"), FA("children-prayer"), "/childcare:rights", "/childcare:tarbiya",
  FA("rank"), FA("mother"), FA("kindness"), FA("kin"),
];
const FAMILY_7 = [
  FA("spouses-kindness"), FA("spouses-good-company"), FA("children-faith"), FA("children-prayer"),
  FA("rank"), FA("mother"), FA("kin"),
];

const KIDS_30 = [
  KW("quran-adab"), KW("quran-hifz"), KW("wudu-kids"), KW("salah-kids"), KW("why-salah"),
  KS("feel"), KW("adhkar-kids"), KW("dua-kids"), KS("kahf"), KW("mosque-adab"),
  KS("yunus"), KW("shukr"), KS("ant"), KW("sidq"), KS("adam"),
  KS("nuh"), KW("siyam-kids"), KW("rahm-kids"), KS("ibrahim-nar"), "/family:k-prayer",
  "/family:k-wudu", KS("yusuf"), "/family:k-parents", "/family:k-honesty", KS("musa-bahr"),
  "/family:k-manners", "/family:k-thanks", KS("dawud"), KS("ayyub"), KS("luqman"),
];
const KIDS_14 = [
  KW("quran-adab"), KW("quran-hifz"), KW("wudu-kids"), KW("salah-kids"), KS("feel"),
  KW("adhkar-kids"), KW("dua-kids"), KS("kahf"), KW("mosque-adab"), KS("yunus"),
  KW("shukr"), KS("ant"), KW("sidq"), KS("luqman"),
];
const KIDS_7 = [KW("quran-adab"), KW("quran-hifz"), KW("wudu-kids"), KW("salah-kids"), KS("feel"), KW("dua-kids"), KS("ant")];

const SETS: Record<PathTheme, Record<PathLength, string[]>> = {
  "new-muslim": { 7: NEW_MUSLIM_7, 14: NEW_MUSLIM_14, 30: NEW_MUSLIM_30 },
  prayer: { 7: PRAYER_7, 14: PRAYER_14, 30: PRAYER_30 },
  family: { 7: FAMILY_7, 14: FAMILY_14, 30: FAMILY_30 },
  "kids-quran": { 7: KIDS_7, 14: KIDS_14, 30: KIDS_30 },
};

export const LEARNING_PATHS: LearningPath[] = PATH_THEMES.flatMap((theme) =>
  PATH_LENGTHS.map((days) => ({ id: theme.id + "-" + days, theme: theme.id, days, steps: keys(SETS[theme.id][days]) })),
);

export function getPath(id: string): LearningPath | undefined {
  return LEARNING_PATHS.find((p) => p.id === id);
}
