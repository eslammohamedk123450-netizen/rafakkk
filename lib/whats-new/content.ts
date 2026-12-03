// ما الجديد: معرّف الإصدار ثابت هنا (غيّره مع كل إصدار جديد ليظهر الحوار مرة واحدة لكل إصدار).
export const WHATS_NEW_ID = "2.0.0";

export type WhatsNewItem = { icon: string; ar: string; en: string };

export const WHATS_NEW_TITLE = { ar: "ما الجديد في هذا الإصدار", en: "What's new in this version" };
export const WHATS_NEW_CLOSE = { ar: "حسنًا", en: "Got it" };

export const WHATS_NEW_ITEMS: WhatsNewItem[] = [
  { icon: "cloud-upload-outline", ar: "نسخة احتياطية إلى Google Drive: احفظ تقدمك وإعداداتك في مجلد التطبيق الخاص داخل حسابك على Drive، واستعدها على جهاز آخر. اختيارية، ولا تعمل إلا بموافقتك، والتطبيق لا يرى أي ملف آخر في حسابك.", en: "Google Drive backup: save your progress and settings in the app's private folder inside your own Drive account, and restore them on another device. Optional, runs only with your consent, and the app cannot see any other file in your account." },
  { icon: "scale-balance", ar: "أحكام الزواج والطلاق والعدة والأقارب أُضيفت لها فصول وأدلة جديدة.", en: "New chapters and evidence for marriage, divorce, the waiting period and relatives." },
  { icon: "heart-pulse", ar: "موضوعات صحية جديدة، ومواقيت الصلاة والتقويم تعرض الآن بالأرقام العربية أو الإنجليزية حسب لغة التطبيق.", en: "New health topics, and prayer times and dates now follow the app language (Arabic or English numerals)." },
];
