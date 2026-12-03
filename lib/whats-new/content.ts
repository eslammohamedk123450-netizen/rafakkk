// ما الجديد: معرّف الإصدار ثابت هنا (غيّره مع كل إصدار جديد ليظهر الحوار مرة واحدة لكل إصدار).
export const WHATS_NEW_ID = "2.1.0";

export type WhatsNewItem = { icon: string; ar: string; en: string };

export const WHATS_NEW_TITLE = { ar: "ما الجديد في هذا الإصدار", en: "What's new in this version" };
export const WHATS_NEW_CLOSE = { ar: "حسنًا", en: "Got it" };

export const WHATS_NEW_ITEMS: WhatsNewItem[] = [
  { icon: "calendar-edit", ar: "مخطط حفظ مرن: اختر سورة كاملة، أو آيات محددة، أو جزءًا، أو صفحات، فيُبنى لك جدول أيام تلقائيًا.", en: "A flexible memorization plan: pick a whole surah, chosen verses, a full juz, or pages, and a day-by-day schedule is built for you automatically." },
  { icon: "calendar-clock", ar: "الجدول يبقى قابلًا للتعديل بعد أن يُبنى: غيّر الأيام والكمية كما تشاء.", en: "The schedule stays editable after it is built: change the days and the amount however you like." },
  { icon: "table-large", ar: "جدول خطة الختم صار أوضح: أعمدة «من» و«إلى» والصفحات والجزء في مكانها.", en: "The khatma plan table is clearer: from and to columns, pages and juz each in their place." },
  { icon: "format-list-numbered", ar: "خطة الختم تعرض أرقام الأيام والمراجعة، فتعرف موضعك في الخطة بسرعة.", en: "The khatma plan shows day numbers and review, so you can see where you are in the plan quickly." },
  { icon: "volume-high", ar: "تنبيه صوتي «اقتربت صلاة …» قبل كل صلاة، بخمسة مقاطع صوتية.", en: "A spoken \"prayer is approaching\" alert before each prayer, with five audio clips." },
  { icon: "book-open-variant", ar: "شروح الأحاديث داخل التطبيق: ٢٥٧ حديثًا بشرح مختصر.", en: "Hadith explanations inside the app: 257 hadiths with a short explanation." },
  { icon: "bookshelf", ar: "الشروح تشمل البخاري ومسلم وأبا داود والترمذي وابن ماجه.", en: "The explanations cover Bukhari, Muslim, Abu Dawud, Tirmidhi and Ibn Majah." },
  { icon: "cloud-download-outline", ar: "تحديثات ذاتية من موقعنا: تُصلَح الأخطاء وتصل التحسينات دون تنزيل نسخة جديدة من المتجر.", en: "Self-hosted updates: fixes and improvements arrive without downloading a new build from the store." },
];
