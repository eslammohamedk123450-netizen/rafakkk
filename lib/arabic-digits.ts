import { getLang } from "@/lib/i18n/core";

const DIGITS = "٠١٢٣٤٥٦٧٨٩";

/** يحوّل الأرقام اللاتينية في رقم أو نص إلى أرقام عربية للعرض فقط. */
export function ad(value: number | string): string {
  if (getLang() === "en") return String(value);
  return String(value).replace(/\d/g, (d) => DIGITS[Number(d)]);
}

/** عدد مع معدوده بقواعد العربية: ١ مفرد، ٢ مثنى، ٣–١٠ جمع، ١١ فأكثر مفرد منصوب. */
export function arabicCount(n: number, forms: { one: string; two: string; few: string; many: string }): string {
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  return ad(n) + " " + (n >= 3 && n <= 10 ? forms.few : forms.many);
}
