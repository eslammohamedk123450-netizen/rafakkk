// نسخة الجوال: نلتقط عرض البطاقة (components/share-card.tsx) صورة PNG بمقاس ١٠٨٠×١٣٥٠ ثم نفتح نافذة المشاركة.
import { captureRef } from "react-native-view-shot";
import * as Sharing from "expo-sharing";
import { CARD_H, CARD_W, type ShareCardData } from "./share-card";

export type ShareResult = "shared" | "saved" | "cancelled" | "failed";

export async function shareCardImage(_card: ShareCardData, _themeId: string, viewRef?: unknown): Promise<ShareResult> {
  try {
    if (!viewRef) return "failed";
    const uri = await captureRef(viewRef as never, { format: "png", quality: 1, result: "tmpfile", width: CARD_W, height: CARD_H });
    if (!(await Sharing.isAvailableAsync())) return "failed";
    await Sharing.shareAsync(uri, { mimeType: "image/png", dialogTitle: "Rafeeq Al-Darb" });
    return "shared";
  } catch {
    return "failed";
  }
}
