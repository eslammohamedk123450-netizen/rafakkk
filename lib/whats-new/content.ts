// ما الجديد: معرّف الإصدار ثابت هنا (غيّره مع كل إصدار جديد ليظهر الحوار مرة واحدة لكل إصدار).
export const WHATS_NEW_ID = "2.2.0";

export type WhatsNewItem = { icon: string; ar: string; en: string };

export const WHATS_NEW_TITLE = { ar: "ما الجديد في هذا الإصدار", en: "What's new in this version" };
export const WHATS_NEW_CLOSE = { ar: "حسنًا", en: "Got it" };

export const WHATS_NEW_ITEMS: WhatsNewItem[] = [
  { icon: "format-size", ar: "خط أكبر وأوضح في التطبيق كله، لقراءة أسهل من غير تقريب الشاشة.", en: "Larger, clearer text across the whole app, so you can read without zooming." },
  { icon: "clock-alert-outline", ar: "تذكير «اقتربت الصلاة» قبل كل صلاة بخمس عشرة دقيقة.", en: "A \"prayer is approaching\" reminder fifteen minutes before every prayer." },
  { icon: "volume-off", ar: "خيار أذان صامت: إشعار بالصلاة بدون صوت لمن يفضّل الهدوء.", en: "A silent adhan option: a prayer notification with no sound." },
  { icon: "gesture-double-tap", ar: "أثناء الأذان: دوسة مزدوجة على زرار الصوت توقفه في الحال.", en: "While the adhan plays, a double tap on the volume button stops it right away." },
  { icon: "palette-outline", ar: "شكل جديد للشاشة الرئيسية: طقس مدينتك، وترتيب أوضح، وهوية ليلية هادئة في كل الشاشات.", en: "A new home screen: your city's weather, a clearer order, and a calm night theme across the app." },
  { icon: "book-open-variant", ar: "قصة لقمان وابنه كاملة: الوصايا العشر بآياتها وشرحها.", en: "The full story of Luqman and his son: the ten counsels with their verses and explanation." },
  { icon: "book-open-variant", ar: "قصة ذي القرنين كاملة: من مغرب الشمس إلى السد، بآياتها وشرحها.", en: "The full story of Dhul-Qarnayn: from the setting sun to the barrier, with its verses and explanation." },
  { icon: "headphones", ar: "الصوت يستمر أثناء التنقل بين الشاشات، ولا يتوقف بمجرد الخروج من شاشة القارئ.", en: "Audio keeps playing while you move between screens instead of stopping when you leave the player." },
  { icon: "clock-edit-outline", ar: "ضبط دقائق الأذان لكل صلاة لوحدها، وحساب أدق بفارق الثواني.", en: "Set the adhan minutes for each prayer separately, with a more precise to-the-second calculation." },
];
