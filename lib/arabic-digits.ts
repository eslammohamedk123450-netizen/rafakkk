const DIGITS = "٠١٢٣٤٥٦٧٨٩";

/** يحوّل الأرقام اللاتينية في رقم أو نص إلى أرقام عربية للعرض فقط. */
export function ad(value: number | string): string {
  return String(value).replace(/\d/g, (d) => DIGITS[Number(d)]);
}
