// حاسبة الزكاة: تقدير لزكاة المال فقط (النقد والادخار وعروض التجارة والذهب المدخر).
// النصاب: ٨٥ جرامًا من الذهب عيار ٢١، والمقدار ربع العشر ٢٫٥٪ (فتاوى دار الإفتاء المصرية المذكورة في دليل الزكاة).
export const NISAB_GOLD_GRAMS = 85;
export const ZAKAT_RATE = 0.025;

const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";

/** يقرأ رقمًا مكتوبًا بأرقام عربية أو لاتينية، ويقبل الفاصلة العربية. غير الصالح يرجع صفرًا. */
export function parseAmount(raw: string): number {
  const spaced = raw
    .replace(/[٠-٩]/g, (d) => String(ARABIC_INDIC.indexOf(d)))
    .replace(/٫/g, ".")
    .replace(/[٬\s]/g, "")
    .replace(/،/g, ",");
  // الفاصلة اللاتينية: فاصل آلاف إن جاءت قبل ثلاث خانات بالضبط (١,٠٠٠,٠٠٠)، وإلا فاصلة عشرية (١٢,٥).
  const latin = /^\d{1,3}(,\d{3})+(\.\d*)?$/.test(spaced) ? spaced.replace(/,/g, "") : spaced.replace(/,/g, ".");
  if (!/^\d*\.?\d*$/.test(latin) || latin === "" || latin === ".") return 0;
  const value = Number(latin);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

export type ZakatInput = {
  goldPricePerGram: number;
  cash: number;
  savedGoldSilverValue: number;
  tradeGoods: number;
  debtsDue: number;
  /** مسألة خصم الدين فيها اختلاف مسمى في فتاوى دار الإفتاء (انظر المدرسة الدينية)، فالاختيار للمستخدم. */
  deductDebts: boolean;
  yearPassed: boolean;
};

export type ZakatResult = {
  total: number;
  net: number;
  nisab: number;
  reachedNisab: boolean;
  due: boolean;
  amount: number;
  needsPrice: boolean;
};

export function calculateZakat(input: ZakatInput): ZakatResult {
  const total = input.cash + input.savedGoldSilverValue + input.tradeGoods;
  const net = Math.max(0, total - (input.deductDebts ? input.debtsDue : 0));
  const nisab = NISAB_GOLD_GRAMS * input.goldPricePerGram;
  const needsPrice = !(input.goldPricePerGram > 0);
  const reachedNisab = !needsPrice && net >= nisab;
  const due = reachedNisab && input.yearPassed;
  const amount = due ? Math.round(net * ZAKAT_RATE * 100) / 100 : 0;
  return { total, net, nisab, reachedNisab, due, amount, needsPrice };
}
