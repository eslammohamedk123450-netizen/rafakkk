import { HADITHS, formatHadithReference } from "../content/hadith-data";
import { activeHadiths } from "../content/hadith-active";
import { QURAN_PAGE_COUNT, QURAN_SURAHS, getQuranPage, getQuranVerse } from "../quran";
import { expandRanges, parseRanges } from "./scope";
import { arabicDigits, quranRef, type MemorizeKind, type Plan, type Unit } from "./plan";

export type Candidate = { kind: MemorizeKind; ref: string; title: string; text: string; source: string; total: number };

export const RECITERS = [
  { id: "Alafasy_128kbps", name: "مشاري العفاسي" },
  { id: "Husary_128kbps", name: "محمود خليل الحصري" },
  { id: "Minshawy_Murattal_128kbps", name: "محمد صديق المنشاوي" },
  { id: "Abdul_Basit_Murattal_192kbps", name: "عبد الباسط عبد الصمد" },
  { id: "Abdurrahmaan_As-Sudais_192kbps", name: "عبد الرحمن السديس" },
  { id: "Maher_AlMuaiqly_64kbps", name: "ماهر المعيقلي" },
] as const;

const pad3 = (n: number) => String(n).padStart(3, "0");

export function ayahAudioUrl(reciterId: string, surah: number, ayah: number): string {
  return `https://everyayah.com/data/${reciterId}/${pad3(surah)}${pad3(ayah)}.mp3`;
}

export const wordsOf = (text: string): string[] => text.split(/\s+/).filter(Boolean);

let versesCache: Record<number, { ayah: number; text: string }[]> | null = null;
export function surahVerses(surah: number): { ayah: number; text: string }[] {
  if (!versesCache) {
    versesCache = {};
    for (let p = 1; p <= QURAN_PAGE_COUNT; p++) {
      for (const v of getQuranPage(p)) (versesCache[v.surah] ??= []).push({ ayah: v.ayah, text: stripBasmala(v.surah, v.ayah, v.text) });
    }
  }
  return versesCache[surah] ?? [];
}

function stripBasmala(surah: number, ayah: number, text: string): string {
  if (ayah !== 1 || surah === 1 || surah === 9) return text;
  const words = text.split(" ");
  const plain = (w: string) => w.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "");
  const head = words.slice(0, 4).map(plain).join(" ");
  return head === plain("بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ") ? words.slice(4).join(" ") : text;
}

export function basmalaText(): string {
  return getQuranVerse(1, 1)?.text ?? "";
}

export function hadithCandidates(): Candidate[] {
  return activeHadiths().map((h) => {
    const words = wordsOf(h.text);
    return { kind: "hadith" as const, ref: h.id, title: `${h.category}: ${words.slice(0, 5).join(" ")}…`, text: h.text, source: formatHadithReference(h), total: words.length };
  });
}

export function dhikrCandidate(record: { id: string; title: string; body: string; sourceName: string }): Candidate {
  return { kind: "dhikr", ref: record.id, title: record.title, text: record.body, source: record.sourceName, total: wordsOf(record.body).length };
}

export function quranCandidate(surah: number, from: number, to: number): Candidate | null {
  const info = QURAN_SURAHS.find((s) => s.id === surah);
  if (!info || !Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to < from || to > info.verseCount) return null;
  const range = from === to ? `الآية ${arabicDigits(from)}` : `الآيات ${arabicDigits(from)} إلى ${arabicDigits(to)}`;
  return { kind: "quran", ref: quranRef(surah, from, to), title: `سورة ${info.name}، ${range}`, text: "", source: `القرآن الكريم، سورة ${info.name}`, total: to - from + 1 };
}

export type UnitContent = { text: string; basmala: boolean; audio: { surah: number; ayah: number }[]; source: string };

export function unitContent(plan: Plan, unit: Unit, textOf: (kind: MemorizeKind, ref: string) => { text: string; source: string } | undefined): UnitContent | null {
  if (plan.kind === "quran") {
    const ranges = parseRanges(plan.ref);
    if (!ranges) return null;
    const verses = expandRanges(ranges).slice(unit.start, unit.end + 1);
    if (!verses.length) return null;
    const textFor = (surah: number, ayah: number) => surahVerses(surah).find((v) => v.ayah === ayah)?.text ?? "";
    const surahOf = (id: number) => QURAN_SURAHS.find((s) => s.id === id)?.name ?? "";
    const basmala = verses[0].ayah === 1 && verses[0].surah !== 1 && verses[0].surah !== 9;
    const audio = verses.map((v) => ({ surah: v.surah, ayah: v.ayah }));
    if (basmala) audio.unshift({ surah: 1, ayah: 1 });
    // عند الانتقال إلى سورة أخرى داخل الوحدة نكتب اسمها بين قوسين لتتضح الحدود.
    const parts = verses.map((v, i) => {
      const head = i > 0 && v.surah !== verses[i - 1].surah ? `\n[سورة ${surahOf(v.surah)}]\n` : "";
      return `${head}${textFor(v.surah, v.ayah)} ﴿${arabicDigits(v.ayah)}﴾`;
    });
    const names = [...new Set(verses.map((v) => v.surah))].map(surahOf);
    return { text: parts.join(" "), basmala, audio, source: `القرآن الكريم، سورة ${names.join(" و")}` };
  }
  const src = textOf(plan.kind, plan.ref);
  if (!src) return null;
  return { text: wordsOf(src.text).slice(unit.start, unit.end + 1).join(" "), basmala: false, audio: [], source: src.source };
}

/** وصف قصير لمدى وحدة قرآنية، مثل «البقرة ١–٥». يرجع null لغير القرآن. */
export function unitRangeLabel(plan: Plan, unit: Unit): string | null {
  if (plan.kind !== "quran") return null;
  const ranges = parseRanges(plan.ref);
  if (!ranges) return null;
  const verses = expandRanges(ranges).slice(unit.start, unit.end + 1);
  if (!verses.length) return null;
  const name = (id: number) => QURAN_SURAHS.find((s) => s.id === id)?.name ?? "";
  const parts: string[] = [];
  let i = 0;
  while (i < verses.length) {
    let j = i;
    while (j + 1 < verses.length && verses[j + 1].surah === verses[i].surah) j++;
    const a = verses[i].ayah, b = verses[j].ayah;
    parts.push(`${name(verses[i].surah)} ${a === b ? arabicDigits(a) : `${arabicDigits(a)}–${arabicDigits(b)}`}`);
    i = j + 1;
  }
  return parts.join("، ");
}
