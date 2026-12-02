// يبني latest.json الذي يرفعه صاحب المشروع مع كل إصدار؛ الملاحظات مصدرها lib/whats-new/content.ts.
import { WHATS_NEW_ITEMS } from "../whats-new/content";
import type { LatestInfo } from "./compare";

export function buildLatestJson(input: { versionName: string; versionCode: number; apkUrl: string; size?: number }): Required<Omit<LatestInfo, "size">> & { size?: number } {
  return {
    versionName: input.versionName,
    versionCode: input.versionCode,
    apkUrl: input.apkUrl,
    ...(typeof input.size === "number" ? { size: input.size } : {}),
    notes: WHATS_NEW_ITEMS.map((i) => i.ar),
    notesEn: WHATS_NEW_ITEMS.map((i) => i.en),
  };
}
