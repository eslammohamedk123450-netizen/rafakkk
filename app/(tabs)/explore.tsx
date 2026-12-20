import { fs } from "@/lib/typography";
import { Linking, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useAppStore } from "@/lib/app-store";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

type ExploreItem = {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  route?: Href;
  action?: "mosques";
  comingSoon?: boolean;
};

type ExploreGroup = { title: string; subtitle: string; icon: ExploreItem["icon"]; items: ExploreItem[] };

const ITEMS_EN: Record<string, [string, string]> = {
 "مكتبة الأحاديث": [
  "Hadith library",
  "Authenticated hadith by topic, with search"
 ],
 "الأربعون النووية بشرح مبسط": [
  "Forty Hadith of Nawawi, simply explained",
  "Forty-two hadith: the meaning, what we learn, and how to apply it in your day"
 ],
 "علوم الحديث": [
  "Hadith sciences",
  "Sahih, hasan and da'if, narrator criticism, and the hadith books and their grades"
 ],
 "القصص الإسلامية": [
  "Islamic stories",
  "Stories of the prophets, the Seerah, the Companions, the imams, and stories from the Sunnah"
 ],
 "أسماء الله الحسنى": [
  "The names of Allah",
  "The meaning of each name with its proof from the Quran and Sunnah"
 ],
 "دعاء الأنبياء": [
  "Prayers of the prophets",
  "Prayers of the prophets and the believers in the Quran, with their meaning from Ibn Kathir"
 ],
 "قصص القرآن من غير الأنبياء": [
  "Quran stories beyond the prophets",
  "Stories not about prophets: the owner of the two gardens, the people of the elephant, and more"
 ],
 "قصص للأطفال": [
  "Stories for children",
  "Short, simple stories for a parent to read to their children, from the Quran and Sunnah"
 ],
 "وصايا القرآن": [
  "Counsel of the Quran",
  "The counsel of Luqman, Al-An'am, Al-Isra, and the etiquette of Al-Hujurat, with meaning from Ibn Kathir"
 ],
 "أذكار ودعاء المواقف": [
  "Supplications for situations",
  "Adhkar and supplications for daily situations, from Hisn al-Muslim and authentic hadith"
 ],
 "علوم القرآن والتجويد": [
  "Quran sciences and tajweed",
  "Revelation and compilation, Makki and Madani, reasons of revelation, tajweed rules, recitation etiquette, and virtues of the surahs"
 ],
 "تعريف بسور القرآن": [
  "Introducing the surahs",
  "When each surah was revealed, its theme, and its virtue, from what is established in the Sahihayn"
 ],
 "احفظ وتعلّم": [
  "Memorize and learn",
  "A plan to memorize hadith, adhkar and verses, with review and reminders"
 ],
 "معلومات سريعة": [
  "Quick facts",
  "Numbers and facts from the Mushaf and the adhkar, with a short quiz"
 ],
 "المسارات التعليمية": [
  "Learning paths",
  "7, 14 and 30 day plans: new Muslim, prayer from scratch, family life, and Quran habits for children"
 ],
 "المسلم الجديد: أول خطوات في الإسلام": [
  "New Muslim: first steps in Islam",
  "The meaning of the two testimonies, first wudu, first prayer, first Ramadan, and dealing with family, in full ordered lessons"
 ],
 "الطهارة والصلاة": [
  "Purification and prayer",
  "Wudu, ghusl and tayammum step by step, with illustrations"
 ],
 "الصلاة تفصيليًا": [
  "Prayer in detail",
  "Forgetfulness, travel, illness, Friday, congregation and sunnahs, from Dar al-Ifta fatwas"
 ],
 "أحكام الأعذار": [
  "Rulings on excuses",
  "Menstruation, postnatal bleeding, irregular bleeding, and making up fasts"
 ],
 "متتبع الصيام": [
  "Fasting tracker",
  "Mondays and Thursdays, the white days, Arafah, Ashura, and six of Shawwal, with reminders and a count of the days you fasted"
 ],
 "عداد قضاء الصلوات": [
  "Missed prayers counter",
  "Enter how many prayers you missed, reduce it with each one made up, and track what remains and the expected finish date"
 ],
 "الصيام وشهر رمضان": [
  "Fasting and Ramadan",
  "Verses on fasting, its rulings, the virtue of Ramadan and Laylat al-Qadr, from the Quran and Ibn Kathir"
 ],
 "رمضان والصيام والأعياد": [
  "Ramadan, fasting and Eids",
  "Fasting, Taraweeh, Laylat al-Qadr, Zakat al-Fitr, Eid and the sacrifice"
 ],
 "شهور الهجرة ومواسم الطاعة": [
  "Hijri months and seasons of worship",
  "Muharram, Rajab, Sha'ban, the last ten nights, the first ten days of Dhul Hijjah, six of Shawwal, and the white days"
 ],
 "دليل الزكاة": [
  "Zakat guide",
  "Who must pay, crops, and recipients, with a simple calculator and links to the Zakat lessons in the school"
 ],
 "الزكاة وتزكية المال": [
  "Zakat and purifying wealth",
  "Verses on spending, Zakat, charity and purifying wealth, from the Quran"
 ],
 "الحج والعمرة والمناسك": [
  "Hajj, Umrah and rites",
  "Ihram, tawaf, sa'i, Arafah, stoning, the sacrifice, and the penalty offering"
 ],
 "الحج والعمرة من القرآن": [
  "Hajj and Umrah in the Quran",
  "The House of Allah, the rites and symbols, and their wisdom, from the Quran"
 ],
 "الحلال والحرام في الطعام واللباس": [
  "Halal and haram in food and clothing",
  "Slaughter, meat, seafood, additives, perfumes, gold and silk"
 ],
 "الرقية الشرعية": [
  "Ruqyah",
  "Ruqyah and protection from the Quran, Sahih al-Bukhari and Muslim, and Dar al-Ifta fatwas"
 ],
 "رحلة الآخرة": [
  "Journey to the Hereafter",
  "Resurrection, gathering, reckoning, the Pool, the Sirat, intercession, Paradise and Hell"
 ],
 "الجنائز والآخرة وأحوال القلب": [
  "Funerals, the Hereafter and states of the heart",
  "Washing, prayer, burial, condolence, the grave, the Scale, repentance, trust in Allah and gratitude"
 ],
 "علامات الساعة": [
  "Signs of the Hour",
  "The minor and major signs in order, from the hadith of Bukhari and Muslim"
 ],
 "أركان الإيمان والعقيدة": [
  "Pillars of faith and creed",
  "The six pillars, tawhid, angels, books, messengers, destiny and the unseen"
 ],
 "أخلاق القلوب": [
  "Character of the heart",
  "Fear, hope, contentment, patience and other works of the heart, from Dar al-Ifta fatwas and articles"
 ],
 "الأسرة والمجتمع": [
  "Family and society",
  "Good companionship, raising children, honoring parents, and dealing with people"
 ],
 "الخطوبة والزواج": [
  "Engagement and marriage",
  "The dowry, the list, the bride's consent, and the guardian"
 ],
 "الطلاق والخلع والعدة": [
  "Divorce, khul' and iddah",
  "Conditions of divorce, innovative divorce, khul', iddah, maintenance, custody, return, and the rights of the divorced woman"
 ],
 "شرح المواريث": [
  "Inheritance explained",
  "Verses of inheritance, barriers to inheriting, what is taken from the estate, and scholarly differences"
 ],
 "الأيمان والنذور": [
  "Oaths and vows",
  "The ruling on oaths, their types, expiation, the false oath, vows, and fulfilling them"
 ],
 "رعاية الطفل": [
  "Child care",
  "The child's rights, breastfeeding, naming, aqiqah, and teaching worship"
 ],
 "أحكام المولود": [
  "Rulings for a newborn",
  "The adhan, tahnik, naming, aqiqah, circumcision, breastfeeding, and supplications for the newborn"
 ],
 "عبادات الأطفال": [
  "Worship for children",
  "We learn prayer, fasting and dhikr: wudu step by step, prayer, gradual fasting, adhkar and mosque etiquette"
 ],
 "بيت الأخلاق والمودة": [
  "House of character and affection",
  "Gentleness, greeting, cooperation, generosity, and controlling anger"
 ],
 "الآداب": [
  "Etiquette",
  "Etiquette of eating and drinking, sleep, greeting, home, mosque, travel, visiting the sick, and neighbors"
 ],
 "حفظ اللسان": [
  "Guarding the tongue",
  "Truthfulness, lying, backbiting, gossip, and reconciling between people"
 ],
 "الرحمة بالخلق": [
  "Mercy to creation",
  "Kindness to animals, merciful slaughter, water, trees, the environment, the weak, servants and neighbors"
 ],
 "سلوكيات الفرد والمجتمع": [
  "Conduct of individual and society",
  "Lessons and real stories from Sahih al-Bukhari: repentance, trust, mercy and generosity"
 ],
 "التعامل مع الناس وحل المشكلات": [
  "Dealing with people and solving problems",
  "Debts, envy, quarrels, suspicion, trust and covenants, from Dar al-Ifta fatwas"
 ],
 "قضايا وفتاوى معاصرة": [
  "Contemporary issues and fatwas",
  "Cryptocurrency, banks, insurance, online work, video games and more, from Dar al-Ifta fatwas"
 ],
 "المال الحديث": [
  "Modern finance",
  "Banks, certificates, funds, insurance, work and e-commerce, from Dar al-Ifta fatwas"
 ],
 "الإسلام والتقنية ووسائل التواصل": [
  "Islam, technology and social media",
  "Online backbiting, privacy, photography, games, rumors, phone addiction, dealing with strangers, and earning online"
 ],
 "أحكام السفر والغربة": [
  "Rulings on travel and living abroad",
  "Shortening prayer, the traveler's fast, Friday, Zakat, sacrifice, living in a foreign country, and etiquette of being abroad"
 ],
 "الصحة والإسعافات": [
  "Health and first aid",
  "Burns, choking, drowning, seizures and head injuries"
 ],
 "أسئلة يسألها غير المسلمين": [
  "Questions non-Muslims ask",
  "God, the Messiah, Mary, jihad, hijab, polygyny, legal penalties and the spread of Islam"
 ],
 "مشكلتك": [
  "Your problem",
  "Pick your problem and the answer appears"
 ],
 "قبل أن تقدم": [
  "Before you proceed",
  "Facing a big step? Review the authenticated lessons before you begin"
 ],
 "المدرسة الدينية": [
  "Religious school",
  "Worship, the heart, transactions, health, funerals and knowledge, from the Quran and Sunnah"
 ],
 "العلوم": [
  "The sciences",
  "The divisions of the religious, rational and natural sciences, from Ibn Khaldun's Muqaddimah"
 ],
 "القواعد الفقهية الميسرة": [
  "Simplified legal maxims",
  "Matters are judged by their intentions, certainty is not removed by doubt, and others: meaning, proof and application"
 ],
 "أسئلة الشباب بأدب": [
  "Young people's questions, politely",
  "Faith, destiny, knowledge, hijab, mixing, and whom to ask when in doubt"
 ],
 "السيرة النبوية": [
  "The Prophet's biography",
  "Chaptered lessons on the life of the Prophet (peace be upon him), from birth to death"
 ],
 "شمائل النبي ﷺ وأخلاقه": [
  "The Prophet's ﷺ character and manners",
  "His generosity, forbearance, humility, loyalty, and treatment of his family and children"
 ],
 "سير الأعلام والشخصيات": [
  "Biographies of notable figures",
  "Chaptered lessons on the Rightly Guided Caliphs, the great Companions and the imams"
 ],
 "الصحابيات": [
  "Women of the Companions",
  "Umm Atiyyah, Asma bint Umays, Umm Haram, Sumayyah, Umm Ayman, Umm Sulaym, Al-Rubayyi bint Mu'awwidh, Nusaybah and others: lives of the women of the Companions"
 ],
 "القادة والأبطال": [
  "Leaders and heroes",
  "Saladin, Qutuz, Tariq ibn Ziyad, Ibn Battuta, Sa'd ibn Abi Waqqas, Khalid ibn al-Walid and the conquest of Mada'in"
 ],
 "العلماء المسلمون": [
  "Muslim scholars",
  "Al-Khwarizmi, Ibn al-Haytham, Al-Razi, Ibn Sina, Al-Biruni and Jabir ibn Hayyan"
 ],
 "الدول الإسلامية عبر التاريخ": [
  "Islamic states through history",
  "The Umayyads, Abbasids, Fatimids, Seljuks, Ayyubids, Mongols, Ottomans and the Crusades"
 ],
 "معارك ومحطات فاصلة": [
  "Decisive battles and milestones",
  "Mu'tah, Tabuk, Yamama, Qadisiyyah, Yarmuk, the conquest of Egypt and Andalusia, Hattin, Ain Jalut and the conquest of Constantinople"
 ],
 "الثقافات والحضارات": [
  "Cultures and civilizations",
  "Centers of learning, scholars of the nations, and comparisons between cultures"
 ],
 "الدول والحضارات": [
  "States and civilizations",
  "Historical lectures in chapters: Greece and others"
 ],
 "الأديان والملل": [
  "Religions and sects",
  "Neutral cultural descriptions from Ibn Kathir and Ibn al-Nadim's Fihrist"
 ],
 "أدوات الصلاة": [
  "Prayer tools",
  "Prayer times, qibla and calendar in one place"
 ],
 "روتين المسلم اليومي": [
  "Daily Muslim routine",
  "Ten daily habits from the Quran and Sunnah, checked off each day"
 ],
 "عدّاد الأذكار اليومي": [
  "Daily dhikr counter",
  "Daily goals from the Sunnah with a counter at your fingertip"
 ],
 "خطة ختم رمضان": [
  "Ramadan Quran completion plan",
  "Spread the rest of the Mushaf over the remaining days of the month"
 ],
 "حاسبة المواريث المبسطة": [
  "Simple inheritance calculator",
  "A guideline estimate of the shares of close heirs"
 ],
 "المساجد القريبة": [
  "Nearby mosques",
  "Open a search for mosques around your location"
 ],
 "المفضلة": [
  "Favorites",
  "The adhkar and hadith you saved"
 ],
 "إنجازاتي": [
  "My achievements",
  "Review your progress and records"
 ],
 "الإعدادات": [
  "Settings",
  "Manage location, prayer times and alerts"
 ]
};
const GROUPS_EN: Record<string, [string, string]> = {
 "القرآن والحديث والأذكار": [
  "Quran, hadith and adhkar",
  "Hadith, stories, names and supplications"
 ],
 "العبادات": [
  "Worship",
  "Prayer, purification, fasting, Zakat, Hajj and ruqyah"
 ],
 "الآخرة والقلب": [
  "The Hereafter and the heart",
  "Funerals, death, signs of the Hour and states of the heart"
 ],
 "الأسرة والحياة اليومية": [
  "Family and daily life",
  "Home, marriage, children, etiquette and dealing with people"
 ],
 "العلم والتاريخ": [
  "Knowledge and history",
  "Religious school, sciences, biographies, civilizations and religions"
 ],
 "أدواتي": [
  "My tools",
  "Prayer, mosques, favorites, achievements and settings"
 ]
};

// أقسام المزيد مجمعة تحت عناوين صغيرة ليسهل الوصول، والبحث يغطي كل الأقسام.
type TranslateFn = ReturnType<typeof useLanguage>["t"];

const buildGroups = (t: TranslateFn): ExploreGroup[] => [
  {
    title: "القرآن والحديث والأذكار",
    subtitle: "الأحاديث والقصص والأسماء والأدعية",
    icon: "book-cross",
    items: [
    { title: "مكتبة الأحاديث", subtitle: "أحاديث موثقة حسب الموضوع مع البحث", icon: "book-open-page-variant", route: "/hadith" },
    { title: "الأربعون النووية بشرح مبسط", subtitle: "اثنان وأربعون حديثًا: المعنى وما يُستفاد وكيف تطبّقه في يومك", icon: "book-open-page-variant-outline", route: "/arbaeen" },
    { title: "علوم الحديث", subtitle: "الصحيح والحسن والضعيف والجرح والتعديل وكتب الحديث ودرجاتها", icon: "check-decagram", route: "/mustalah" },
    { title: "القصص الإسلامية", subtitle: "قصص الأنبياء والسيرة والصحابة والأئمة وقصص من السنة", icon: "book-heart-outline", route: "/islamic-stories" },
    { title: "أسماء الله الحسنى", subtitle: "الأسماء التسعة والتسعون، لكل اسم تأمل", icon: "star-crescent", route: "/asma" },
    { title: t("explore.sabrStories.title"), subtitle: t("explore.sabrStories.subtitle"), icon: "heart-multiple-outline", route: "/sabr-stories" },
    { title: "دعاء الأنبياء", subtitle: "أدعية الأنبياء وأدعية المؤمنين في القرآن مع معناها من تفسير ابن كثير", icon: "message-star-outline", route: "/prophets-duas" },
    { title: "قصص القرآن من غير الأنبياء", subtitle: "قصص ليست للأنبياء: صاحب الجنتين وأصحاب الفيل وغيرهم", icon: "text-box-outline", route: "/qisas-quran" },
    { title: "مسار الأطفال", subtitle: "أدعية وآداب وقصص في تبويبات للصغار", icon: "human-child", route: "/kids-track" },
    { title: "قصص للأطفال", subtitle: "قصص قصيرة بلغة بسيطة يقرؤها الأب أو الأم لأطفالهم، من القرآن والسنة", icon: "teddy-bear", route: "/kids-stories" },
    { title: "وصايا القرآن", subtitle: "وصايا لقمان والأنعام والإسراء وآداب الحجرات مع معناها من تفسير ابن كثير", icon: "script-text-outline", route: "/wasaya" },
    { title: "أذكار ودعاء المواقف", subtitle: "أذكار وأدعية لمواقف اليوم من حصن المسلم والأحاديث الصحيحة", icon: "hands-pray", route: "/situations" },
    { title: "علوم القرآن والتجويد", subtitle: "نزول القرآن وجمعه والمكي والمدني وأسباب النزول وأحكام التجويد وآداب التلاوة وفضل السور", icon: "book-open-variant", route: "/quran-sciences" },
    { title: "تعريف بسور القرآن", subtitle: "نزول كل سورة وموضوعها وفضلها مما ثبت في الصحيحين", icon: "format-list-numbered", route: "/surah-intros" },
    { title: t("explore.tadabbur.title"), subtitle: t("explore.tadabbur.subtitle"), icon: "thought-bubble-outline", route: "/tadabbur" },
    { title: "احفظ وتعلّم", subtitle: "خطة حفظ أحاديث وأذكار وآيات بمراجعة وتذكير", icon: "brain", route: "/memorize" },
    { title: "دفتر الشكر والدعاء", subtitle: "اكتب نعم الله عليك ودعواتك على جهازك فقط، مع تذكير بمراجعتها", icon: "notebook-heart-outline", route: "/journal" },
    { title: "خطة الختم والورد", subtitle: "اختم المصحف على ٣٠ أو ٦٠ أو ٩٠ يومًا بورد يومي متابع من المصحف", icon: "book-check-outline", route: "/khatma" },
    { title: "ملفي وشاراتي ودعوة صديق", subtitle: "شارات إنجازك ورابط دعوتك ورمز QR وملفك على جهازك فقط", icon: "account-circle-outline", route: "/profile" },
    { title: "معلومات سريعة", subtitle: "أرقام وحقائق من المصحف والأذكار مع اختبار قصير", icon: "lightbulb-on-outline", route: "/facts" },
    { title: "تحديات الطاعة", subtitle: "صلة الرحم والصدقة والاستغفار وبر الوالدين لمدة ٧ أو ٣٠ يومًا بعلامة يومية وسلسلة", icon: "flag-checkered", route: "/challenges" },
    { title: "اختبار العائلة", subtitle: "أسئلة من القرآن والسيرة والفقه الميسر بنقاط ومستويات ولاعبين متناوبين", icon: "account-group", route: "/quiz" },
    ],
  },
  {
    title: "العبادات",
    subtitle: "الصلاة والطهارة والصيام والزكاة والحج والرقية",
    icon: "hands-pray",
    items: [
      { title: "المسارات التعليمية", subtitle: "خطط من ٧ و١٤ و٣٠ يومًا: المسلم الجديد، الصلاة من الصفر، الحياة الأسرية، وعادات القرآن للأطفال", icon: "map-marker-path", route: "/paths" },
      { title: "المسلم الجديد: أول خطوات في الإسلام", subtitle: "معنى الشهادتين وأول وضوء وأول صلاة وأول رمضان والتعامل مع الأهل، دروس كاملة مرتبة", icon: "sprout-outline", route: "/new-muslim" },
      { title: "الطهارة والصلاة", subtitle: "الوضوء والغسل والتيمم خطوة بخطوة برسومات", icon: "water-outline", route: "/tahara" },
      { title: "الصلاة تفصيليًا", subtitle: "السهو والسفر والمرض والجمعة والجماعة والسنن من فتاوى دار الإفتاء", icon: "mosque-outline", route: "/prayer-detail" },
      { title: "ماذا تفعل لو كنت إمامًا؟", subtitle: "سجود السهو، ونسيان الركعة أو الركن، والركعة الزائدة، والشك في العدد، وتنبيه المأمومين", icon: "account-voice", route: "/imam-mistakes" },
      { title: "أحكام الأعذار", subtitle: "الحيض والنفاس والاستحاضة وقضاء الصوم", icon: "hand-wash-outline", route: "/excuses" },
      { title: "متتبع الصيام", subtitle: "الاثنين والخميس والأيام البيض وعرفة وعاشوراء وست شوال، مع تذكير وعدّ للأيام التي صمتها", icon: "calendar-check", route: "/fasting-tracker" },
      { title: "عداد قضاء الصلوات", subtitle: "أدخل عدد الفوائت، وأنقص عند كل قضاء، وتابع المتبقي والتاريخ المتوقع للانتهاء", icon: "calendar-refresh-outline", route: "/qada-prayers" },
      { title: "الصيام وشهر رمضان", subtitle: "آيات الصيام وأحكامه وفضل رمضان وليلة القدر، من القرآن وتفسير ابن كثير", icon: "moon-waning-crescent", route: "/siyam" },
      { title: "رمضان والصيام والأعياد", subtitle: "الصيام والتراويح وليلة القدر وزكاة الفطر والعيد والأضحية", icon: "weather-night", route: "/ramadan" },
      { title: "شهور الهجرة ومواسم الطاعة", subtitle: "المحرم ورجب وشعبان والعشر الأواخر وعشر ذي الحجة وست شوال والأيام البيض", icon: "calendar-star", route: "/seasons" },
      { title: "دليل الزكاة", subtitle: "على من تجب والزروع والمصارف، مع حاسبة بسيطة وروابط لدروس الزكاة في المدرسة", icon: "hand-heart-outline", route: "/zakat" },
      { title: "الزكاة وتزكية المال", subtitle: "آيات الإنفاق والزكاة والصدقة وتزكية المال، من القرآن", icon: "cash-multiple", route: "/zakat-quran" },
      { title: "الحج والعمرة والمناسك", subtitle: "الإحرام والطواف والسعي وعرفة والرمي والهدي والفدية", icon: "airplane-takeoff", route: "/hajj" },
      { title: "الحج والعمرة من القرآن", subtitle: "بيت الله والمناسك والشعائر وحكمتها، من القرآن", icon: "home-city-outline", route: "/hajj-quran" },
      { title: "الحلال والحرام في الطعام واللباس", subtitle: "الذبائح واللحوم والبحريات والمضافات والعطور والذهب والحرير", icon: "silverware-fork-knife", route: "/halal" },
      { title: "الرقية الشرعية", subtitle: "الرقية والتحصين بنصوص القرآن وصحيح البخاري ومسلم وفتاوى دار الإفتاء", icon: "shield-check-outline", route: "/ruqya" },
    ],
  },
  {
    title: "الآخرة والقلب",
    subtitle: "الجنائز والموت وعلامات الساعة وأحوال القلب",
    icon: "weather-sunset",
    items: [
      { title: "رحلة الآخرة", subtitle: "البعث والحشر والحساب والحوض والصراط والشفاعة والجنة والنار", icon: "weather-sunset", route: "/akhira" },
      { title: "الجنائز والآخرة وأحوال القلب", subtitle: "الغسل والصلاة والدفن والتعزية والقبر والميزان والتوبة والتوكل والشكر", icon: "grave-stone", route: "/afterlife" },
      { title: "علامات الساعة", subtitle: "العلامات الصغرى والكبرى بالترتيب من أحاديث البخاري ومسلم", icon: "timer-sand", route: "/signs" },
      { title: "أركان الإيمان والعقيدة", subtitle: "الأركان الستة والتوحيد والملائكة والكتب والرسل والقدر والغيب", icon: "numeric-6-circle-outline", route: "/arkan" },
      { title: "أخلاق القلوب", subtitle: "الخوف والرجاء والرضا والصبر وسائر أعمال القلوب من فتاوى دار الإفتاء ومقالاتها", icon: "heart-cog-outline", route: "/heart" },
    ],
  },
  {
    title: "الأسرة والحياة اليومية",
    subtitle: "البيت والزواج والأولاد والآداب والتعامل مع الناس",
    icon: "account-group",
    items: [
      { title: "الأسرة والمجتمع", subtitle: "حسن العشرة وتربية الأبناء وبر الوالدين والتعامل مع الناس", icon: "account-group-outline", route: "/family" },
      { title: "الخطوبة والزواج", subtitle: "المهر والقائمة ورضا البنت والولي", icon: "ring", route: "/marriage" },
      { title: "الطلاق والخلع والعدة", subtitle: "شروط الطلاق والطلاق البدعي والخلع والعدة والنفقة والحضانة والرجعة وحقوق المطلقة", icon: "gavel", route: "/divorce" },
      { title: "شرح المواريث", subtitle: "آيات المواريث وموانع الإرث وما يخرج من التركة والخلاف بين العلماء", icon: "scale-balance", route: "/mawarith" },
      { title: "الأيمان والنذور", subtitle: "حكم اليمين وأنواعها وكفارتها واليمين الغموس والنذر والوفاء به", icon: "handshake-outline", route: "/aiman" },
      { title: "رعاية الطفل", subtitle: "حقوق الطفل والرضاعة والتسمية والعقيقة وتعليمه العبادة", icon: "baby-carriage", route: "/childcare" },
      { title: "أحكام المولود", subtitle: "الأذان والتحنيك والتسمية والعقيقة والختان والرضاعة والدعاء للمولود", icon: "baby", route: "/newborn" },
      { title: "عبادات الأطفال", subtitle: "نتعلم الصلاة والصيام والذكر: الوضوء خطوة خطوة والصلاة والصيام التدريجي والأذكار وآداب المسجد", icon: "star-face", route: "/kids-worship" },
      { title: "بيت الأخلاق والمودة", subtitle: "الرفق والسلام والتعاون والكرم وضبط الغضب", icon: "home-heart", route: "/home-ethics" },
      { title: "الآداب", subtitle: "آداب الطعام والشراب والنوم والسلام والبيت والمسجد والسفر وعيادة المريض والجار", icon: "human-greeting-variant", route: "/adab" },
      { title: "حفظ اللسان", subtitle: "الصدق والكذب والغيبة والنميمة والإصلاح بين الناس", icon: "message-alert-outline", route: "/tongue" },
      { title: "الرحمة بالخلق", subtitle: "الرفق بالحيوان والذبح الرحيم والماء والشجر والبيئة والضعفاء والخادم والجار", icon: "hand-heart", route: "/mercy" },
      { title: "سلوكيات الفرد والمجتمع", subtitle: "عبر وقصص من الواقع من صحيح البخاري: التوبة والأمانة والرحمة والكرم", icon: "book-heart", route: "/stories-real" },
      { title: "التعامل مع الناس وحل المشكلات", subtitle: "الديون والحسد والخصام وسوء الظن والأمانة والعهد من فتاوى دار الإفتاء", icon: "account-multiple-outline", route: "/people" },
      { title: "قضايا وفتاوى معاصرة", subtitle: "العملات الرقمية والبنوك والتأمين والعمل أونلاين والألعاب الإلكترونية وغيرها من فتاوى دار الإفتاء", icon: "newspaper-variant-outline", route: "/muasara" },
      { title: "المال الحديث", subtitle: "البنوك والشهادات والصناديق والتأمين والعمل والتجارة الإلكترونية من فتاوى دار الإفتاء", icon: "bank-outline", route: "/modern-money" },
      { title: "الإسلام والتقنية ووسائل التواصل", subtitle: "الغيبة على الإنترنت والخصوصية والتصوير والألعاب والشائعات وإدمان الهاتف والتعامل مع الغرباء والربح من الإنترنت", icon: "web", route: "/tech" },
      { title: "أحكام السفر والغربة", subtitle: "قصر الصلاة وصيام المسافر والجمعة والزكاة والأضحية والإقامة في بلد غريب وآداب الغربة", icon: "airplane", route: "/travel" },
      { title: "الصحة والإسعافات", subtitle: "الحروق والغصة والغرق ونوبة الصرع وإصابات الرأس", icon: "medical-bag", route: "/health" },
      { title: "أسئلة يسألها غير المسلمين", subtitle: "الله والمسيح ومريم والجهاد والحجاب وتعدد الزوجات والحدود وانتشار الإسلام", icon: "comment-question-outline", route: "/questions" },
      { title: "مشكلتك", subtitle: "اختر مشكلتك ويظهر لك الجواب", icon: "lifebuoy", route: "/problems" },
      { title: "قبل أن تقدم", subtitle: "موقف أنت مقبل عليه؟ راجع الدروس الموثقة قبل أن تبدأ", icon: "clipboard-check-outline", route: "/before-act" },
    ],
  },
  {
    title: "العلم والتاريخ",
    subtitle: "المدرسة الدينية والعلوم والسير والحضارات والأديان",
    icon: "compass-outline",
    items: [
      { title: "المدرسة الدينية", subtitle: "العبادات والقلب والمعاملات والصحة والجنائز والعلم من القرآن والسنة", icon: "school", route: "/school" },
      { title: "العلوم", subtitle: "أقسام العلوم الشرعية والعقلية والكونية من مقدمة ابن خلدون", icon: "atom", route: "/science" },
      { title: "القواعد الفقهية الميسرة", subtitle: "الأمور بمقاصدها واليقين لا يزول بالشك وغيرهما: المعنى والدليل والتطبيق", icon: "format-list-checks", route: "/qawaid" },
      { title: "أسئلة الشباب بأدب", subtitle: "الإيمان والقدر والعلم والحجاب والاختلاط ومن تسأل عند الإشكال", icon: "help-circle-outline", route: "/youth" },
      { title: "السيرة النبوية", subtitle: "دروس مقسمة إلى فصول في سيرة النبي صلى الله عليه وسلم من المولد إلى الوفاة", icon: "road-variant", route: "/seerah" },
      { title: "شمائل النبي ﷺ وأخلاقه", subtitle: "كرمه وحلمه وتواضعه ووفاؤه ومعاملته لأهله وللأطفال", icon: "heart-pulse", route: "/shamail" },
      { title: "سير الأعلام والشخصيات", subtitle: "دروس مقسمة إلى فصول في سير الخلفاء الراشدين وكبار الصحابة والأئمة", icon: "account-star-outline", route: "/personalities" },
      { title: "الصحابيات", subtitle: "أم عطية وأسماء بنت عميس وأم حرام وسمية وأم أيمن وأم سليم والربيع بنت معوذ ونسيبة وغيرهن: سير نساء الصحابة", icon: "account-heart-outline", route: "/sahabiyat" },
      { title: "القادة والأبطال", subtitle: "صلاح الدين وقطز وطارق بن زياد وابن بطوطة وسعد بن أبي وقاص وخالد بن الوليد وفتح المدائن", icon: "shield-sword-outline", route: "/figures" },
      { title: "العلماء المسلمون", subtitle: "الخوارزمي وابن الهيثم والرازي وابن سينا والبيروني وجابر بن حيان", icon: "flask-outline", route: "/scientists" },
      { title: "الدول الإسلامية عبر التاريخ", subtitle: "الأمويون والعباسيون والفاطميون والسلاجقة والأيوبيون والمغول والعثمانيون والحروب الصليبية", icon: "castle", route: "/states" },
      { title: "معارك ومحطات فاصلة", subtitle: "مؤتة وتبوك واليمامة والقادسية واليرموك وفتح مصر وفتح الأندلس وحطين وعين جالوت وفتح القسطنطينية", icon: "sword-cross", route: "/battles" },
      { title: "الثقافات والحضارات", subtitle: "مراكز العلم وعلماء الأمم ومقارنات بين الثقافات", icon: "earth", route: "/cultures" },
      { title: "الدول والحضارات", subtitle: "محاضرات تاريخية في فصول: اليونان وغيرها", icon: "bank", route: "/civilizations" },
      { title: "الأديان والملل", subtitle: "تعريفات ثقافية محايدة من تفسير ابن كثير وفهرست ابن النديم", icon: "book-open-variant", route: "/religions" },
    ],
  },
  {
    title: "أدواتي",
    subtitle: "الصلاة والمساجد والمفضلة والإنجازات والإعدادات",
    icon: "tools",
    items: [
      { title: "أدوات الصلاة", subtitle: "المواقيت والقبلة والتقويم في مكان واحد", icon: "clock-time-four-outline", route: "/(tabs)/prayer" },
      { title: "روتين المسلم اليومي", subtitle: "عشر عادات يومية من الكتاب والسنة، تعلّم ما أنجزته منها كل يوم", icon: "calendar-check-outline", route: "/daily-routine" },
      { title: "عدّاد الأذكار اليومي", subtitle: "أهداف يومية من السنة بعدّاد يلمسه إصبعك", icon: "counter", route: "/adhkar-counter" },
      { title: "خطة ختم رمضان", subtitle: "وزّع ما بقي من المصحف على أيام الشهر الباقية", icon: "book-open-page-variant-outline", route: "/ramadan-khatma" },
      { title: "حاسبة المواريث المبسطة", subtitle: "تقدير استرشادي لأنصبة الورثة الأقربين", icon: "calculator-variant-outline", route: "/mawarith-calc" },
      { title: "المساجد القريبة", subtitle: "افتح البحث عن المساجد حول موقعك", icon: "mosque", action: "mosques" },
      { title: "المفضلة", subtitle: "الأذكار والأحاديث التي احتفظت بها", icon: "heart-outline", route: "/(tabs)/favorites" },
      { title: "إنجازاتي", subtitle: "راجع تقدمك وسجلاتك", icon: "chart-box-outline", route: "/(tabs)/achievements" },
      { title: "الإعدادات", subtitle: "إدارة الموقع والمواقيت والتنبيهات", icon: "cog-outline", route: "/settings" },
    ],
  },
];

export default function ExploreScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { store } = useAppStore();
  const { colors } = useSulyTheme();

  const openItem = async (item: ExploreItem) => {
    if (item.comingSoon) return;
    if (item.route) { router.push(item.route); return; }
    if (item.action === "mosques") {
      if (!store.location) { router.push("/settings"); return; }
      const query = encodeURIComponent(`mosques near ${store.location.latitude},${store.location.longitude}`);
      try { await Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`); }
      catch { /* Keep the current screen if Maps is unavailable. */ }
    }
  };

  return (
    <AppScreen>
      <ScreenHeading title={pick("استكشف", "Explore")} subtitle={pick("خدمات وأقسام التطبيق", "App services and sections")} />
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "700", textAlign: startAlign() }}>{pick("ابدأ من المكان الذي تحتاجه", "Start where you need")}</Text>
        <Text style={{ color: colors.muted, lineHeight: fs(21), textAlign: startAlign() }}>{pick("الخدمات المتاحة تفتح أقسام التطبيق مباشرة، والميزات التي لم تكتمل موضّح أنها قيد الإعداد.", "Available services open app sections directly; unfinished features are marked as in preparation.")}</Text>
      </SulyCard>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={pick("ابحث في كل التطبيق", "Search the whole app")}
        onPress={() => router.push("/search" as never)}
        style={({ pressed }) => ({ flexDirection: rowDir(), alignItems: "center", gap: 10, borderRadius: 19, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.surface, padding: 14, opacity: pressed ? 0.75 : 1 })}
      >
        <MaterialCommunityIcons name="magnify" size={24} color={colors.gold} />
        <Text style={{ color: colors.muted, fontSize: fs(14), textAlign: startAlign(), flex: 1 }}>{pick("ابحث في الأقسام والأحاديث والقصص", "Search sections, hadith and stories")}</Text>
      </Pressable>
      {buildGroups(t).map((group) => (
        <View key={group.title} style={{ gap: 10 }}>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10, marginTop: 8 }}>
            <MaterialCommunityIcons name={group.icon} size={22} color={colors.gold} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{pick(group.title, GROUPS_EN[group.title]?.[0] ?? group.title)}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(11.5), textAlign: startAlign() }}>{pick(group.subtitle, GROUPS_EN[group.title]?.[1] ?? group.subtitle)}</Text>
            </View>
          </View>
        <View style={{ flexDirection: rowDir(), flexWrap: "wrap", gap: 10 }}>
          {group.items.map((item) => (
            <Pressable
              key={item.title}
              disabled={!!item.comingSoon}
              onPress={() => void openItem(item)}
              accessibilityRole={item.comingSoon ? "text" : "button"}
              style={({ pressed }) => ({
                width: "48%",
                minHeight: 126,
                borderRadius: 19,
                borderWidth: 1,
                borderColor: item.comingSoon ? colors.border : colors.gold + "66",
                backgroundColor: colors.surface,
                padding: 13,
                justifyContent: "space-between",
                opacity: item.comingSoon ? 0.62 : pressed ? 0.75 : 1,
              })}
            >
              <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
                <MaterialCommunityIcons name={item.icon} size={23} color={colors.gold} />
              </View>
              <View style={{ alignItems: "flex-end", gap: 4 }}>
                <Text style={{ color: colors.text, fontSize: fs(14), fontWeight: "800", textAlign: startAlign() }}>{pick(item.title, ITEMS_EN[item.title]?.[0] ?? item.title)}</Text>
                <Text style={{ color: colors.muted, fontSize: fs(11), lineHeight: fs(17), textAlign: startAlign() }}>{item.comingSoon ? pick("قريبًا", "Coming soon") : pick(item.subtitle, ITEMS_EN[item.title]?.[1] ?? item.subtitle)}</Text>
              </View>
            </Pressable>
          ))}
        </View>
        </View>
      ))}
    </AppScreen>
  );
}
