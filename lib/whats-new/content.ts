// ما الجديد: معرّف الإصدار ثابت هنا (غيّره مع كل إصدار جديد ليظهر الحوار مرة واحدة لكل إصدار).
export const WHATS_NEW_ID = "1.0.4";

export type WhatsNewItem = { icon: string; ar: string; en: string };

export const WHATS_NEW_TITLE = { ar: "ما الجديد في هذا الإصدار", en: "What's new in this version" };
export const WHATS_NEW_CLOSE = { ar: "حسنًا", en: "Got it" };

export const WHATS_NEW_ITEMS: WhatsNewItem[] = [
  { icon: "bell-ring-outline", ar: "أذان أدق: يعمل الأذان كاملًا في وقته حتى لو كان التطبيق مغلقًا، ومن الإشعار تستطيع إيقافه أو تأجيله أو تسجيل الصلاة (أندرويد).", en: "More reliable adhan: it plays in full at prayer time even when the app is closed, and you can stop it, snooze it or log the prayer from the notification (Android)." },
  { icon: "translate", ar: "واجهة إنجليزية أوسع: القصص والسيرة والأحكام وغيرها صارت متاحة بالإنجليزية، مع ترجمة لمعاني القرآن في المصحف.", en: "Much more of the app in English: stories, Seerah, rulings and more, plus an English translation of the Quran in the reader." },
  { icon: "book-open-variant", ar: "معاني الكلمات الغريبة في المصحف: المس الكلمة لتقرأ معناها من كتابين معتمدين في غريب القرآن.", en: "Meanings of difficult Quran words: tap a word in the reader to see its meaning from two reference books." },
  { icon: "account-group-outline", ar: "حكايات الصحابة أكثر بكثير: فصول جديدة عن عدد كبير من الصحابة والصحابيات.", en: "Many more stories of the Companions: new chapters about a large number of Companions." },
  { icon: "scale-balance", ar: "أحكام جديدة مع الأدلة: دليل للزكاة والحج ورمضان، وأحكام السفر والغربة.", en: "New rulings with evidence: guides for Zakat, Hajj and Ramadan, and rulings on travel and living abroad." },
  { icon: "help-circle-outline", ar: "المشكلات والفتاوى تضاعفت: أكثر من ٧٠ موضوعًا بعد أن كانت نحو ٣٨.", en: "Problems and fatwas doubled: over 70 topics, up from about 38." },
  { icon: "map-marker-path", ar: "السيرة النبوية أغنى: غزوات ووقائع إضافية على الخريطة والخط الزمني.", en: "A richer Seerah: more battles and events on the map and the timeline." },
  { icon: "bookshelf", ar: "مكتبات جديدة تظهر في الرئيسية عند وصولها.", en: "New libraries appear on the home screen when they arrive." },
  { icon: "heart-outline", ar: "أحكام الزواج والطلاق والعدة أُعيد ترتيبها وتدقيق أدلتها لتكون أوضح.", en: "Marriage, divorce and waiting-period rulings were reorganised and their evidence rechecked to be clearer." },
];
