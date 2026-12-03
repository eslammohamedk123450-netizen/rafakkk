// ما الجديد: معرّف الإصدار ثابت هنا (غيّره مع كل إصدار جديد ليظهر الحوار مرة واحدة لكل إصدار).
export const WHATS_NEW_ID = "2.1.0";

export type WhatsNewItem = { icon: string; ar: string; en: string };

export const WHATS_NEW_TITLE = { ar: "ما الجديد في هذا الإصدار", en: "What's new in this version" };
export const WHATS_NEW_CLOSE = { ar: "حسنًا", en: "Got it" };

export const WHATS_NEW_ITEMS: WhatsNewItem[] = [
  { icon: "headphones", ar: "قصص الأطفال بصوت هادئ قبل النوم: تُحمَّل مرة واحدة ثم تعمل بلا إنترنت، وقصة العينة مضمّنة في التطبيق.", en: "Kids stories as calm bedtime audio: downloaded once, then they play offline, and the sample story is bundled in the app." },
  { icon: "cloud-upload-outline", ar: "نسخة احتياطية إلى Google Drive: احفظ تقدمك وإعداداتك في مجلد التطبيق الخاص داخل حسابك على Drive، واستعدها على جهاز آخر. اختيارية، ولا تعمل إلا بموافقتك، والتطبيق لا يرى أي ملف آخر في حسابك.", en: "Google Drive backup: save your progress and settings in the app's private folder inside your own Drive account, and restore them on another device. Optional, runs only with your consent, and the app cannot see any other file in your account." },
  { icon: "heart-broken-outline", ar: "الطلاق والعدة: موضوع جديد عن التعامل بعد الطلاق، مع أدلة وفصول إضافية في أحكام الزواج والطلاق.", en: "Divorce and the waiting period: a new topic on life after divorce, with more evidence and chapters on marriage and divorce rulings." },
  { icon: "heart-pulse", ar: "موضوعات صحية جديدة، منها موضوع الزكاة والعلاج.", en: "New health topics, including zakat and medical treatment." },
  { icon: "face-woman-veil-outline", ar: "موضوع الحجاب: أدلة إضافية مع درجة الحديث.", en: "The hijab topic: added evidence with the hadith grading." },
  { icon: "baby-face-outline", ar: "تربية الأطفال: حديث الكفالة استُبدل بحديث أصح إسنادًا.", en: "Raising children: the kafala hadith was replaced with a better-attested one." },
  { icon: "book-open-page-variant-outline", ar: "مقدمات السور: السور الخمس المختلف فيها صارت مكتوبًا عليها «مختلف فيها»، ومعها ملاحظة عن مصحف ابن مسعود.", en: "Surah introductions: the five disputed surahs are now marked as disputed, with a note about Ibn Masud's mushaf." },
  { icon: "clock-outline", ar: "مواقيت الصلاة والتقويم تعرض الآن بالأرقام العربية أو الإنجليزية حسب لغة التطبيق.", en: "Prayer times and dates now follow the app language (Arabic or English numerals)." },
  { icon: "magnify", ar: "البحث والواجهة: تنبيه أوضح أن البحث بالعربية فقط، وملاحظة أن الأذان وتنبيهات الصلاة في تطبيق أندرويد.", en: "Search and interface: a clearer note that search works on Arabic words, and that the adhan and prayer alerts are in the Android app." },
];
