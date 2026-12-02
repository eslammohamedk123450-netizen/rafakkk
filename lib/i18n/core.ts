import { uiAr, type UiKey } from "./ui-ar";
import { uiEn } from "./ui-en";

// Pure module (no react-native imports) so tests and plain helpers can use it.
export type Lang = "ar" | "en";
export const LANGUAGE_KEY = "rafeeq.language";

// The current language lives in a module variable so style helpers (rowDir, startAlign...) work inside any
// inline style without a hook. LanguageProvider remounts the tree on change so everything re-reads it.
let current: Lang = "ar";
export const setCurrentLang = (lang: Lang) => { current = lang; };
export const getLang = (): Lang => current;
export const isRTL = (): boolean => current === "ar";

/** flexDirection for a row whose first item sits at the reading start (right in Arabic, left in English). */
export const rowDir = (): "row-reverse" | "row" => (current === "ar" ? "row-reverse" : "row");
/** textAlign for start-aligned text. */
export const startAlign = (): "right" | "left" => (current === "ar" ? "right" : "left");
/** alignItems / alignSelf for start-aligned boxes in a column. */
export const startItems = (): "flex-end" | "flex-start" => (current === "ar" ? "flex-end" : "flex-start");
export const writingDir = (): "rtl" | "ltr" => (current === "ar" ? "rtl" : "ltr");
/** Icon name for "go back" (arrow points toward the start side). */
export const backArrow = (): "arrow-right" | "arrow-left" => (current === "ar" ? "arrow-right" : "arrow-left");
/** Icon name for "forward / open" chevrons. */
export const forwardChevron = (): "chevron-left" | "chevron-right" => (current === "ar" ? "chevron-left" : "chevron-right");

export function translate(lang: Lang, key: UiKey, params?: Record<string, string | number>): string {
  const raw = (lang === "en" ? uiEn[key] : undefined) || uiAr[key];
  if (!params) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, name) => (name in params ? String(params[name]) : `{${name}}`));
}
/** Non-hook translate using the current language. */
export const t = (key: UiKey, params?: Record<string, string | number>) => translate(current, key, params);
