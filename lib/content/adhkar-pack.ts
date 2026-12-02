// أذكار المكتبة: المدمج، أو حزمة أحدث منه إن نزلت. الحزمة لا تُقبل إلا إذا حوت كل سجل مدمج
// (قد تضيف سجلات جديدة)، لأن التثبيت يحذف سجلات المكتبة التي لا تظهر في القائمة.
import type { ContentRecord } from "@/lib/local-db";
import { packDataSync } from "../content-packs/registry";
import { BUILTIN_CONTENT } from "./seed";

export function isSafeAdhkarPack(pack: ContentRecord[], builtin: ContentRecord[] = BUILTIN_CONTENT): boolean {
  const ids = new Set(pack.map((r) => r.id));
  return ids.size === pack.length && builtin.every((r) => ids.has(r.id));
}

export function effectiveAdhkar(): ContentRecord[] {
  const pack = packDataSync<ContentRecord[]>("adhkar", BUILTIN_CONTENT);
  return pack !== BUILTIN_CONTENT && isSafeAdhkarPack(pack) ? pack : BUILTIN_CONTENT;
}
