// Arabic UI strings. Key = stable id. Add new keys here, then add the English text in ui-en.ts
// (TypeScript fails the build if a key is missing there).
export const uiAr = {
  "tab.home": "الرئيسية",
  "tab.quran": "القرآن",
  "tab.adhkar": "الأذكار",
  "tab.prayer": "الصلاة",
  "tab.more": "المزيد",
  "common.back": "رجوع",
  "settings.title": "الإعدادات",
  "settings.subtitle": "تحكم في بياناتك ومواقيتك وتنبيهاتك",
  "settings.language": "اللغة",
  "settings.language.hint": "غيّر لغة التطبيق بين العربية والإنجليزية",
  "settings.language.ar": "العربية",
  "settings.language.en": "English",
} as const;
export type UiKey = keyof typeof uiAr;
