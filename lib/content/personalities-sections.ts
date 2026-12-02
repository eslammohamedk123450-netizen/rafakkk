import type { FamilySection } from "./family-data";
import { RASHIDUN_TOPICS, IMAMS_TOPICS, MOTHERS_TOPICS, SAHABA_TOPICS, DAWLATAYN_TOPICS, ULAMA_DAWLATAYN_TOPICS, ANDALUS_MAMALIK_TOPICS, TABIIIN_TOPICS, MUHADDITHIN_TOPICS, FUTUHAT_TOPICS, MUARRIKHUN_TOPICS, HUFFAZ_TOPICS } from "./personalities-data";

export const PERSONALITIES_SECTIONS: FamilySection[] = [
  {
    id: "rashidun",
    title: "الخلفاء الراشدون",
    description: "سير أبي بكر وعمر وعثمان وعلي رضي الله عنهم: الخلافة والفتوح وجمع القرآن وبناء الدولة، دروس مقسمة إلى فصول من كتب التاريخ والسير.",
    topics: RASHIDUN_TOPICS,
  },
  {
    id: "imams",
    title: "الأئمة الأربعة",
    description: "سير الأئمة الأربعة: أبي حنيفة ومالك والشافعي وأحمد رحمهم الله، نشأتهم وطلبهم العلم ومصنفاتهم وما ابتلوا به، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: IMAMS_TOPICS,
  },
  {
    id: "mothers",
    title: "أمهات المؤمنين وبيت النبوة",
    description: "سير خديجة وعائشة وأم سلمة أمهات المؤمنين وفاطمة الزهراء وأسماء ذات النطاقين رضي الله عنهن: الإيمان الأول والهجرة والعلم والصبر، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: MOTHERS_TOPICS,
  },
  {
    id: "sahaba",
    title: "كبار الصحابة",
    description: "سير حمزة وبلال وخالد وأبي هريرة وسلمان ومصعب رضي الله عنهم: إسلامهم وصبرهم وجهادهم وروايتهم، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: SAHABA_TOPICS,
  },
  {
    id: "dawlatayn",
    title: "رجال الدولتين الأموية والعباسية",
    description: "سير معاوية وعبد الملك بن مروان وعمر بن عبد العزيز وأبي جعفر المنصور وهارون الرشيد والمأمون: الحكم والعلم والغزو والعبادة، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: DAWLATAYN_TOPICS,
  },
  {
    id: "ulama-dawlatayn",
    title: "علماء عصري الدولتين",
    description: "سير الحسن البصري والأوزاعي والليث بن سعد وعبد الله بن المبارك وأبي يوسف رحمهم الله: طلب العلم والزهد والفتيا، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: ULAMA_DAWLATAYN_TOPICS,
  },
  {
    id: "andalus-mamalik",
    title: "أعلام الأندلس وعصر المماليك",
    description: "سير ابن حزم والعز بن عبد السلام والنووي وابن قيم الجوزية وابن النفيس رحمهم الله: العلم والتصنيف والإنكار على المنكر، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: ANDALUS_MAMALIK_TOPICS,
  },
  {
    id: "tabiin",
    title: "أئمة التابعين",
    description: "سير محمد بن سيرين وسعيد بن المسيب وابن شهاب الزهري وعطاء بن أبي رباح وسفيان الثوري وسفيان بن عيينة رحمهم الله: حملة العلم عن الصحابة، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: TABIIIN_TOPICS,
  },
  {
    id: "muhaddithin",
    title: "أئمة الحديث أصحاب الكتب",
    description: "سير البخاري وأبي داود والترمذي والنسائي وابن ماجة رحمهم الله: الرحلة في طلب الحديث وتصنيف الصحاح والسنن، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: MUHADDITHIN_TOPICS,
  },
  {
    id: "futuhat",
    title: "قادة الفتوح",
    description: "سيرة محمد بن القاسم فاتح السند: فتح ديبل ويوم الرور وبلوغ ملتان، دروس مقسمة إلى فصول من كتب التاريخ.",
    topics: FUTUHAT_TOPICS,
  },
  {
    id: "muarrikhun",
    title: "أئمة التفسير والتاريخ والحديث",
    description: "سير ابن جرير الطبري وابن قتيبة والخطيب البغدادي والبيهقي وابن الجوزي وابن الأثير رحمهم الله: أصحاب التصانيف الكبار في التفسير والتاريخ والحديث، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: MUARRIKHUN_TOPICS,
  },
  {
    id: "huffaz",
    title: "حفاظ الحديث وفقهاء الأمة",
    description: "سير ابن خزيمة والطحاوي والطبراني والدارقطني والبغوي والمزي رحمهم الله: الرحلة في طلب الحديث والتصنيف والعبادة حتى آخر العمر، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: HUFFAZ_TOPICS,
  },
];
