// شارات الإنجاز. تُحسب من سجلات الجهاز فقط، ولا تعني تقييمًا دينيًا.
export type BadgeInput = {
  prayerLogs: Record<string, Partial<Record<string, "completed" | "noted">>>;
  dailyBest: number;
  pagesReadByDate: Record<string, number[]>;
  tasbeehCounts: Record<string, number>;
  dhikrCounts: Record<string, Record<string, number>>;
  hasKhatmaPlan: boolean;
  fastingDays: number;
  favorites: number;
  invitesShared: number;
};

export type BadgeDef = { id: string; ar: string; en: string; hintAr: string; hintEn: string; icon: string; test: (i: BadgeInput) => boolean };

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
export const completedPrayers = (i: BadgeInput) =>
  Object.values(i.prayerLogs).reduce((n, day) => n + Object.values(day ?? {}).filter((s) => s === "completed").length, 0);
export const uniquePagesRead = (i: BadgeInput) => new Set(Object.values(i.pagesReadByDate).flat()).size;
export const totalTasbeeh = (i: BadgeInput) => sum(Object.values(i.tasbeehCounts));
export const totalDhikr = (i: BadgeInput) => sum(Object.values(i.dhikrCounts).flatMap((d) => Object.values(d)));

export const BADGES: BadgeDef[] = [
  { id: "first-prayer", ar: "أول صلاة مسجّلة", en: "First prayer logged", hintAr: "سجّل صلاة واحدة", hintEn: "Log one prayer", icon: "mosque", test: (i) => completedPrayers(i) >= 1 },
  { id: "prayers-100", ar: "مئة صلاة", en: "100 prayers", hintAr: "سجّل ١٠٠ صلاة", hintEn: "Log 100 prayers", icon: "star-circle-outline", test: (i) => completedPrayers(i) >= 100 },
  { id: "lesson-7", ar: "أسبوع مع درس اليوم", en: "A week of daily lessons", hintAr: "٧ أيام متتالية", hintEn: "7 days in a row", icon: "calendar-week", test: (i) => i.dailyBest >= 7 },
  { id: "lesson-30", ar: "شهر مع درس اليوم", en: "A month of daily lessons", hintAr: "٣٠ يومًا متتالية", hintEn: "30 days in a row", icon: "calendar-month-outline", test: (i) => i.dailyBest >= 30 },
  { id: "pages-100", ar: "مئة صفحة", en: "100 Quran pages", hintAr: "اقرأ ١٠٠ صفحة مختلفة", hintEn: "Read 100 different pages", icon: "book-open-variant", test: (i) => uniquePagesRead(i) >= 100 },
  { id: "pages-604", ar: "ختمة قراءة", en: "Full mushaf read", hintAr: "اقرأ صفحات المصحف كلها (٦٠٤)", hintEn: "Read all 604 pages", icon: "book-check-outline", test: (i) => uniquePagesRead(i) >= 604 },
  { id: "tasbeeh-1000", ar: "ألف تسبيحة", en: "1,000 tasbeeh", hintAr: "ألف تسبيحة في السبحة", hintEn: "1,000 on the tasbeeh counter", icon: "counter", test: (i) => totalTasbeeh(i) >= 1000 },
  { id: "dhikr-500", ar: "خمسمئة ذكر", en: "500 adhkar", hintAr: "٥٠٠ ذكر من الأذكار", hintEn: "500 adhkar counted", icon: "hands-pray", test: (i) => totalDhikr(i) >= 500 },
  { id: "khatma-plan", ar: "بدأت خطة ختم", en: "Started a khatma plan", hintAr: "ابدأ خطة ختم", hintEn: "Start a khatma plan", icon: "flag-checkered", test: (i) => i.hasKhatmaPlan },
  { id: "fasting-10", ar: "عشرة أيام صيام", en: "10 fasting days", hintAr: "سجّل ١٠ أيام صيام", hintEn: "Log 10 fasting days", icon: "weather-night", test: (i) => i.fastingDays >= 10 },
  { id: "favorites-10", ar: "عشر مفضلات", en: "10 favorites", hintAr: "احفظ ١٠ عناصر في المفضلة", hintEn: "Save 10 favorites", icon: "heart-outline", test: (i) => i.favorites >= 10 },
  { id: "invite-first", ar: "دعوت أول صديق", en: "Shared an invite", hintAr: "شارك رابط الدعوة مرة", hintEn: "Share your invite link once", icon: "share-variant-outline", test: (i) => i.invitesShared >= 1 },
];

export function earnedBadgeIds(input: BadgeInput): string[] {
  return BADGES.filter((b) => b.test(input)).map((b) => b.id);
}

/** الشارات المكتسبة الجديدة فقط (لا تُسحب شارة بعد كسبها). */
export function newlyEarned(input: BadgeInput, have: Record<string, string>): string[] {
  return earnedBadgeIds(input).filter((id) => !(id in have));
}
