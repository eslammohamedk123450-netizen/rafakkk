import { SEERAH_MADANI_TOPICS } from "../content/seerah-madani-data";
import { EN as EN_MADANI } from "../content/en/seerah-madani-data";
import { getLang } from "../i18n/core";
import type { SeerahMapEvent, SeerahMapStop } from "../content/seerah-map";

export type Pt = { x: number; y: number };

/** يحوّل خطوط العرض والطول إلى نقاط رسم داخل مستطيل، بنسبة صحيحة بين الاتجاهين (إسقاط مستطيل مبسط). */
export function projectStops(stops: { lat: number; lon: number }[], width: number, height: number, pad = 48): Pt[] {
  if (stops.length === 0) return [];
  const lats = stops.map((s) => s.lat);
  const lons = stops.map((s) => s.lon);
  const latMid = (Math.min(...lats) + Math.max(...lats)) / 2;
  const k = Math.cos((latMid * Math.PI) / 180);
  const xs = stops.map((s) => s.lon * k);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...lats), maxY = Math.max(...lats);
  const spanX = maxX - minX, spanY = maxY - minY;
  const cx = width / 2, cy = height / 2;
  if (spanX < 1e-9 && spanY < 1e-9) return stops.map(() => ({ x: cx, y: cy }));
  const scale = Math.min((width - 2 * pad) / (spanX || 1e-9), (height - 2 * pad) / (spanY || 1e-9));
  const offX = cx - ((minX + maxX) / 2) * scale;
  const offY = cy + ((minY + maxY) / 2) * scale;
  return stops.map((s, i) => ({ x: xs[i] * scale + offX, y: offY - s.lat * scale }));
}

export type StopChapter = { title: string; paragraphs: string[] };

/** فصول المحطة كما هي في درس السيرة. ترجع فارغة إن لم يوجد الدرس أو الفصل (يكشفه الاختبار). */
export function stopChapters(stop: SeerahMapStop): StopChapter[] {
  const topic = SEERAH_MADANI_TOPICS.find((t) => t.id === stop.topic);
  const chapters = topic?.lecture?.chapters ?? [];
  return stop.chapters.flatMap((title) => {
    const idx = chapters.findIndex((x) => x.title === title);
    const c = chapters[idx];
    if (!c) return [];
    // English edition: same chapter by position (counts equal the Arabic ones).
    const en = getLang() === "en" ? (EN_MADANI[stop.topic]?.lecture?.chapters as { title?: string; paragraphs?: string[] }[] | undefined)?.[idx] : undefined;
    return [{ title: en?.title ?? c.title, paragraphs: (en?.paragraphs as string[] | undefined) ?? c.paragraphs }];
  });
}

/** يقتطع فقرة عند آخر نهاية جملة أو مسافة قبل الحد، دون كلمة مبتورة. */
export function clipParagraph(text: string, max = 420): string {
  const t = text.trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const stop = Math.max(cut.lastIndexOf("."), cut.lastIndexOf("،"), cut.lastIndexOf(" "));
  return cut.slice(0, stop > 80 ? stop : max).trimEnd() + "…";
}

export function eventStopCount(e: SeerahMapEvent): number {
  return e.stops.length;
}

/** المحطة السابقة والتالية داخل الحدث، مع الوقوف عند الطرفين. */
export function stepIndex(current: number, delta: 1 | -1, count: number): number {
  return Math.min(count - 1, Math.max(0, current + delta));
}
