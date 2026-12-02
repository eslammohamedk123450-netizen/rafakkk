// الورد القرآني اليومي المخصص: يحسب صفحات ورد اليوم من آخر صفحة توقف عندها المستخدم
// وهدفه اليومي وما قرأه اليوم فعلًا. دوال نقية.
// الدليل (الدرس أولًا): حديث أبي أمامة في صحيح مسلم ٨٠٤ على sunnah.com (muslim:804)،
// دون إسناد. الترجمة الإنجليزية في lib/content/en/quran-wird.ts منقولة حرفيًا من sunnah.com.
import { QURAN_PAGE_COUNT } from "./index";

export type WirdEvidence = {
  id: string;
  /** النص العربي كما ورد في المصدر. */
  text: string;
  /** المرجع بالعربية (المصدر والتخريج). */
  reference: string;
};

export const WIRD_EVIDENCE: WirdEvidence[] = [
  {
    id: "h-muslim-804a",
    text: "عن أبي أمامة الباهلي رضي الله عنه قال: سمعت رسول الله ﷺ يقول: «اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لِأَصْحَابِهِ».",
    reference: "رواه مسلم، كتاب صلاة المسافرين وقصرها، رقم ٨٠٤",
  },
];

export type WirdSuggestion = {
  /** أول صفحة في ورد اليوم. */
  startPage: number;
  /** آخر صفحة في ورد اليوم. */
  endPage: number;
  /** ما تبقى من الهدف اليومي بالصفحات (صفر يعني أن الهدف تم). */
  remainingPages: number;
  /** هل أتم المستخدم هدف اليوم؟ */
  done: boolean;
};

/**
 * يقترح ورد اليوم: يكمل من الصفحة التالية لآخر صفحة توقف عندها المستخدم،
 * ويتجاوز الصفحات التي سُجلت قراءتها اليوم، وبطول ما تبقى من الهدف اليومي.
 * عند بلوغ نهاية المصحف يعود الاقتراح إلى أول المصحف (ختمة جديدة).
 */
export function suggestWird(input: { lastPage: number | null; dailyTarget: number; pagesReadToday: number[] }): WirdSuggestion {
  const target = Math.max(1, Math.floor(input.dailyTarget) || 1);
  const readToday = new Set(input.pagesReadToday.filter((p) => Number.isInteger(p) && p >= 1 && p <= QURAN_PAGE_COUNT));
  const remaining = Math.max(target - readToday.size, 0);
  const last = input.lastPage && input.lastPage >= 1 && input.lastPage <= QURAN_PAGE_COUNT ? Math.floor(input.lastPage) : 0;
  let start = last >= QURAN_PAGE_COUNT ? 1 : last + 1;
  while (readToday.has(start) && start < QURAN_PAGE_COUNT) start += 1;
  const length = Math.max(remaining, 1);
  const end = Math.min(start + length - 1, QURAN_PAGE_COUNT);
  return { startPage: start, endPage: end, remainingPages: remaining, done: remaining === 0 };
}
