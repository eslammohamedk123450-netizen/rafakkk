import type { AudioSource } from "expo-audio";

// صوتيات «قصة قبل النوم» لقصص الأطفال.
//
// الحجم الكبير للتسجيلات الكاملة (نحو ٤-٧ ميجابايت للقصة) يجعل تضمينها كلها في
// الحزمة غير عملي، لذلك تُستضاف الملفات كأصول في إصدار GitHub للمستودع نفسه،
// وتُحمَّل عند أول ضغطة وتُخزَّن على الجهاز، فتعمل بعدها بلا اتصال. وتبقى قصة
// العينة مضمّنة في الحزمة لتعمل بلا اتصال من أول تثبيت.
//
// ملف كل قصة في الإصدار يحمل اسم معرّفها: <id>.m4a
export const KIDS_AUDIO_BASE_URL = "https://github.com/eslammohamedk123450-netizen/rafakkk/releases/download/kids-stories-audio-v1/";

export type KidsStoryAudio = {
  // ملف مضمّن في حزمة التطبيق يعمل بلا اتصال (قصة العينة).
  bundled?: AudioSource;
  // اسم الملف البعيد في الإصدار للتحميل عند الطلب.
  remote: string;
};

// لا يُذكر في bundled إلا معرّف قصة لها ملف موجود فعلًا في assets/audio/stories
// حتى لا يفشل البناء. لا توجد اليوم قصة مضمّنة: كلها تُحمَّل عند أول ضغطة وتُخزَّن،
// فحجم الحزمة لا يحمل تسجيلات كاملة.
export const KIDS_STORIES_AUDIO: Record<string, KidsStoryAudio> = {
  feel: { remote: "feel.m4a" },
  kahf: { remote: "kahf.m4a" },
  yunus: { remote: "yunus.m4a" },
  ant: { remote: "ant.m4a" },
  cow: { remote: "cow.m4a" },
  dog: { remote: "dog.m4a" },
  camel: { remote: "camel.m4a" },
  cave: { remote: "cave.m4a" },
  adam: { remote: "adam.m4a" },
  nuh: { remote: "nuh.m4a" },
  "ibrahim-nar": { remote: "ibrahim-nar.m4a" },
  yusuf: { remote: "yusuf.m4a" },
  "musa-bahr": { remote: "musa-bahr.m4a" },
  dawud: { remote: "dawud.m4a" },
  ayyub: { remote: "ayyub.m4a" },
  salih: { remote: "salih.m4a" },
  luqman: { remote: "luqman.m4a" },
  "umar-food": { remote: "umar-food.m4a" },
  anas: { remote: "anas.m4a" },
  "ibn-abbas": { remote: "ibn-abbas.m4a" },
  hasan: { remote: "hasan.m4a" },
  "amr-salama": { remote: "amr-salama.m4a" },
  zaid: { remote: "zaid.m4a" },
  usama: { remote: "usama.m4a" },
  tahakkur: { remote: "tahakkur.m4a" },
  salam: { remote: "salam.m4a" },
  umm: { remote: "umm.m4a" },
  sidq: { remote: "sidq.m4a" },
  jar: { remote: "jar.m4a" },
  imata: { remote: "imata.m4a" },
};
