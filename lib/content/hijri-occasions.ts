// مناسبات التقويم الهجري: الشهر واليوم (وآخر اليوم إن امتدت المناسبة) والعنوان بالعربية والإنجليزية.
// endDay: "end" يعني آخر يوم في الشهر (٢٩ أو ٣٠).
export type HijriOccasionRecord = { month: number; day: number; endDay?: number | "end"; ar: string; en: string };
export type Occasion = { day: number; endDay?: number; title: string };

export const HIJRI_OCCASIONS: HijriOccasionRecord[] = [
  { month: 1, day: 1, ar: "رأس السنة الهجرية", en: "Islamic New Year" },
  { month: 1, day: 10, ar: "عاشوراء", en: "Ashura" },
  { month: 3, day: 12, ar: "المولد النبوي", en: "The Prophet's birthday" },
  { month: 7, day: 27, ar: "الإسراء والمعراج", en: "Isra and Miraj" },
  { month: 9, day: 1, ar: "أول رمضان", en: "First of Ramadan" },
  { month: 9, day: 21, endDay: "end", ar: "ليلة القدر في العشر الأواخر", en: "Laylat al-Qadr in the last ten nights" },
  { month: 10, day: 1, ar: "عيد الفطر", en: "Eid al-Fitr" },
  { month: 12, day: 9, ar: "يوم عرفة", en: "Day of Arafah" },
  { month: 12, day: 10, ar: "عيد الأضحى", en: "Eid al-Adha" },
];

export function monthOccasions(records: readonly HijriOccasionRecord[], month: number, daysInMonth: number, lang: "ar" | "en"): Occasion[] {
  return records
    .filter((r) => r.month === month)
    .map((r) => ({ day: r.day, ...(r.endDay === undefined ? {} : { endDay: r.endDay === "end" ? daysInMonth : r.endDay }), title: lang === "en" ? r.en : r.ar }));
}
