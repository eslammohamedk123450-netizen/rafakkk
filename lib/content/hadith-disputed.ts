// أحاديث وردت درجتها عند بعض المحدثين بالضعف مع تصحيح غيرهم لها (من أقوال المحدثين في نسخة المصدر).
// تُعرض بعلامة صغيرة "مختلف في درجته". الأحاديث القوية بلا علامة. يتحقق الاختبار من اكتمال القائمة.
export const DISPUTED_HADITH_LABEL = "مختلف في درجته";

export const DISPUTED_HADITH = new Set<string>([
  "سنن أبي داود، حديث ٥٢١٢",
  "سنن الترمذي، حديث ٢٧٢٧",
  "سنن الترمذي، حديث ١٠٨٥",
  "سنن الترمذي، حديث ٢٠٩٢",
  "سنن الترمذي، حديث ١٥١٤",
  "سنن الترمذي، حديث ٣٥١٣",
]);

export function isDisputedHadith(reference: string): boolean {
  return DISPUTED_HADITH.has(reference);
}
