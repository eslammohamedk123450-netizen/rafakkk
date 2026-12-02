// شروح الأحاديث المعروضة بزر «تفسير الحديث». المفتاح: اسم الكتاب ثم رقم الحديث بالأرقام العربية، مثل «البخاري ٥٠» و«مسلم ٨» (رقم مسلم بترقيم عبد الباقي، الجزء الصحيح فقط).
// النص عربي فصيح بلا روابط ولا أسانيد، وتفصل الفقرات بسطر فارغ. المصدر اسم كتاب الشرح فقط. الحديث بلا شرح هنا يخفى زره.
export type HadithSharh = { text: string; source: string };

export const HADITH_SHARH: Record<string, HadithSharh> = {};

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const toArabicDigits = (value: string | number) => String(value).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);
const toLatinDigits = (value: string) => value.replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)));

const BOOKS: [RegExp, string][] = [
  [/أبي داود|أبو داود|أبى داود/, "أبو داود"],
  [/ابن ماجه|ابن ماجة/, "ابن ماجه"],
  [/الترمذي/, "الترمذي"],
  [/النسائي/, "النسائي"],
  [/البخاري/, "البخاري"],
  [/(^|[\s،:])مسلم/, "مسلم"],
];

// يبني مفتاح الشرح من الكتاب والرقم (الجزء الصحيح فقط من رقم مثل ٨أ أو 2901.01).
export function sharhKey(book: string, number: string | number): string | null {
  const name = BOOKS.find(([pattern]) => pattern.test(book))?.[1];
  const digits = /\d+/.exec(toLatinDigits(String(number)));
  if (!name || !digits) return null;
  return name + " " + toArabicDigits(Number(digits[0]));
}

// يستخرج المفتاح من نص مرجع مثل «صحيح مسلم، حديث ٨» أو «رواه البخاري، رقم ٥٠ · صحيح».
export function sharhKeyFromReference(reference: string): string | null {
  const text = toLatinDigits(reference);
  for (const [pattern, name] of BOOKS) {
    const match = pattern.exec(text);
    if (!match) continue;
    const after = text.slice(match.index + match[0].length);
    const digits = /\d+/.exec(after);
    if (digits) return name + " " + toArabicDigits(Number(digits[0]));
  }
  return null;
}

export function findSharh(key: string | null): HadithSharh | null {
  if (!key) return null;
  const entry = HADITH_SHARH[key];
  return entry && entry.text.trim().length > 0 ? entry : null;
}
