import { getLang } from "./i18n/core";
// الساعة الحية: الوقت الحالي في المنطقة الزمنية المحفوظة (مدينة المواقيت)، وإلا بتوقيت الجهاز.
const DIGITS = "٠١٢٣٤٥٦٧٨٩";
const arabicDigits = (value: number, pad = 2) => { const t = String(value).padStart(pad, "0"); return getLang() === "en" ? t : t.replace(/\d/g, (d) => DIGITS[Number(d)]); };

export type ClockParts = { hour: number; minute: number; second: number; period: "ص" | "م"; text: string; zone: string };

function partsIn(date: Date, timeZone?: string) {
  const format = (zone?: string) =>
    Object.fromEntries(
      new Intl.DateTimeFormat("en-GB", { ...(zone ? { timeZone: zone } : {}), hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" })
        .formatToParts(date)
        .map((part) => [part.type, part.value]),
    );
  try {
    return { fields: format(timeZone), zone: timeZone ?? "" };
  } catch {
    return { fields: format(undefined), zone: "" };
  }
}

export function clockParts(date: Date, timeZone?: string): ClockParts {
  const { fields, zone } = partsIn(date, timeZone);
  const h24 = Number(fields.hour) % 24;
  const minute = Number(fields.minute);
  const second = Number(fields.second);
  const hour = h24 % 12 === 0 ? 12 : h24 % 12;
  const period = h24 < 12 ? "ص" : "م";
  return { hour, minute, second, period, zone, text: `${arabicDigits(hour, 1)}:${arabicDigits(minute)}:${arabicDigits(second)}` };
}
