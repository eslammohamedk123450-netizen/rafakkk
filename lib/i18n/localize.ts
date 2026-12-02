import { getLang, type Lang } from "./core";

// English content convention: lib/content/en/<same-file-name-as-the-Arabic-file>.ts exports
//   export const EN: Record<string, DeepPartial<Item>>   // keyed by the Arabic item's id
// localize() overlays the English fields on the Arabic items. Anything missing falls back to Arabic.

export type DeepPartial<T> = T extends (infer U)[] ? DeepPartial<U>[] : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;

function isPlain(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function merge(base: unknown, en: unknown, enById?: Record<string, unknown>): unknown {
  if (en === undefined || en === null) return base;
  if (typeof base === "string") return typeof en === "string" && en.trim() ? en : base;
  if (Array.isArray(base)) {
    if (!Array.isArray(en) || en.length !== base.length) return base.map((item) => mergeById(item, enById));
    return base.map((item, i) => merge(mergeById(item, enById), en[i], enById));
  }
  if (isPlain(base) && isPlain(en)) {
    const out: Record<string, unknown> = { ...base };
    for (const key of Object.keys(base)) if (key in en) out[key] = merge(base[key], en[key], enById);
    return out;
  }
  return typeof base === typeof en ? en : base; // numbers, booleans
}

function mergeById(item: unknown, enById?: Record<string, unknown>): unknown {
  if (!enById || !isPlain(item) || typeof item.id !== "string" || !(item.id in enById)) return item;
  return merge(item, enById[item.id], enById);
}

/** Overlay English on one item (object with id). Same-length arrays are merged element by element. */
export function localizeItem<T extends { id: string }>(item: T, en: Record<string, DeepPartial<T>> | undefined, lang: Lang = getLang()): T {
  if (lang !== "en" || !en) return item;
  return mergeById(item, en as Record<string, unknown>) as T;
}

/** Overlay English on a list. Nested objects that also have ids are looked up in the same map. */
export function localize<T extends { id: string }>(items: readonly T[], en: Record<string, DeepPartial<T>> | undefined, lang: Lang = getLang()): T[] {
  if (lang !== "en" || !en) return items as T[];
  return items.map((item) => mergeById(item, en as Record<string, unknown>) as T);
}

/** Pick between a ready Arabic and English string (fallback to Arabic when English is empty). */
export function pick(ar: string, en?: string, lang: Lang = getLang()): string {
  return lang === "en" && en && en.trim() ? en : ar;
}
