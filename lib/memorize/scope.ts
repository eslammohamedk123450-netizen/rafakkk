// نطاق الحفظ المرن: جزء كامل، أو سورة، أو صفحات من المصحف، أو خليط من هذه. كل نطاق يتحول إلى قائمة مقاطع (سورة، من آية، إلى آية)
// تُخزَّن في مرجع الخطة بصيغة «٢:١-٥;٣:١-١٠»، فتبقى الخطط القديمة (مقطع واحد) كما هي.
import { QURAN_PAGE_COUNT, QURAN_SURAHS, getQuranPage } from "../quran";

export type QuranRange = { surah: number; from: number; to: number };

/** بداية كل جزء (سورة، آية) كما في مصحف المدينة. الجزء ينتهي قبل بداية الذي يليه. */
export const JUZ_STARTS: readonly [number, number][] = [
  [1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82], [6, 111], [7, 88], [8, 41],
  [9, 93], [11, 6], [12, 53], [15, 1], [17, 1], [18, 75], [21, 1], [23, 1], [25, 21], [27, 56],
  [29, 46], [33, 31], [36, 28], [39, 32], [41, 47], [46, 1], [51, 31], [58, 1], [67, 1], [78, 1],
];
export const JUZ_COUNT = JUZ_STARTS.length;
/** أقصى عدد آيات في خطة واحدة (المصحف كله). */
export const MAX_SCOPE_VERSES = 6236;

type Verse = { surah: number; ayah: number };
let order: Verse[] | null = null;
let indexOf: Map<number, number> | null = null;
const keyOf = (surah: number, ayah: number) => surah * 1000 + ayah;

/** كل آيات المصحف بترتيبها. */
function allVerses(): Verse[] {
  if (!order) {
    order = [];
    for (let p = 1; p <= QURAN_PAGE_COUNT; p++) for (const v of getQuranPage(p)) order.push({ surah: v.surah, ayah: v.ayah });
    order.sort((a, b) => a.surah - b.surah || a.ayah - b.ayah);
    indexOf = new Map(order.map((v, i) => [keyOf(v.surah, v.ayah), i]));
  }
  return order;
}
const positionOf = (surah: number, ayah: number): number => {
  allVerses();
  return indexOf!.get(keyOf(surah, ayah)) ?? -1;
};

/** يضم آيات متتالية إلى مقاطع داخل السورة الواحدة. */
export function toRanges(verses: Verse[]): QuranRange[] {
  const out: QuranRange[] = [];
  for (const v of verses) {
    const last = out[out.length - 1];
    if (last && last.surah === v.surah && v.ayah === last.to + 1) last.to = v.ayah;
    else out.push({ surah: v.surah, from: v.ayah, to: v.ayah });
  }
  return out;
}

export function rangeBetween(start: Verse, end: Verse): QuranRange[] {
  const a = positionOf(start.surah, start.ayah);
  const b = positionOf(end.surah, end.ayah);
  if (a < 0 || b < a) return [];
  return toRanges(allVerses().slice(a, b + 1));
}

export function juzRanges(juz: number): QuranRange[] {
  if (!Number.isInteger(juz) || juz < 1 || juz > JUZ_COUNT) return [];
  const [s, a] = JUZ_STARTS[juz - 1];
  const all = allVerses();
  const endPos = juz === JUZ_COUNT ? all.length - 1 : positionOf(...JUZ_STARTS[juz]) - 1;
  const startPos = positionOf(s, a);
  return startPos < 0 || endPos < startPos ? [] : toRanges(all.slice(startPos, endPos + 1));
}

export function surahRanges(surah: number): QuranRange[] {
  const info = QURAN_SURAHS.find((x) => x.id === surah);
  return info ? [{ surah, from: 1, to: info.verseCount }] : [];
}

/** صفحات المصحف من صفحة إلى صفحة (تشمل الطرفين). */
export function pageRanges(fromPage: number, toPage: number): QuranRange[] {
  if (!Number.isInteger(fromPage) || !Number.isInteger(toPage) || fromPage < 1 || toPage < fromPage || toPage > QURAN_PAGE_COUNT) return [];
  const verses: Verse[] = [];
  for (let p = fromPage; p <= toPage; p++) for (const v of getQuranPage(p)) verses.push({ surah: v.surah, ayah: v.ayah });
  return toRanges(verses);
}

export function scopeTotal(ranges: QuranRange[]): number {
  return ranges.reduce((n, r) => n + (r.to - r.from + 1), 0);
}

export function encodeRanges(ranges: QuranRange[]): string {
  return ranges.map((r) => `${r.surah}:${r.from}-${r.to}`).join(";");
}

/** يقرأ المرجع (مقطعًا واحدًا أو أكثر). يرجع null إن كان فيه ما لا يصح. */
export function parseRanges(ref: string): QuranRange[] | null {
  if (!ref) return null;
  const out: QuranRange[] = [];
  for (const part of ref.split(";")) {
    const m = /^(\d+):(\d+)-(\d+)$/.exec(part);
    if (!m) return null;
    const r = { surah: Number(m[1]), from: Number(m[2]), to: Number(m[3]) };
    const info = QURAN_SURAHS.find((x) => x.id === r.surah);
    if (!info || r.from < 1 || r.to < r.from || r.to > info.verseCount) return null;
    out.push(r);
  }
  return out;
}

/** يدمج مقاطع الخليط: يزيل التكرار والتداخل ويرتبها بترتيب المصحف. */
export function mergeRanges(ranges: QuranRange[]): QuranRange[] {
  const seen = new Set<number>();
  const verses: Verse[] = [];
  for (const r of ranges) for (let a = r.from; a <= r.to; a++) if (!seen.has(keyOf(r.surah, a))) { seen.add(keyOf(r.surah, a)); verses.push({ surah: r.surah, ayah: a }); }
  verses.sort((x, y) => x.surah - y.surah || x.ayah - y.ayah);
  return toRanges(verses);
}

/** آيات النطاق كلها بالترتيب الذي يُحفظ به (ترتيب المقاطع كما اختارها المستخدم). */
export function expandRanges(ranges: QuranRange[]): Verse[] {
  const out: Verse[] = [];
  for (const r of ranges) for (let a = r.from; a <= r.to; a++) out.push({ surah: r.surah, ayah: a });
  return out;
}

export function describeScope(ranges: QuranRange[]): string {
  const name = (id: number) => QURAN_SURAHS.find((x) => x.id === id)?.name ?? "";
  if (ranges.length === 1) return `سورة ${name(ranges[0].surah)}`;
  return ranges.length <= 3 ? ranges.map((r) => name(r.surah)).join(" و") : `${name(ranges[0].surah)} وما بعدها (${ranges.length} مقاطع)`;
}
