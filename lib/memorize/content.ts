import { HADITHS, formatHadithReference } from "../content/hadith-data";
import { activeHadiths } from "../content/hadith-active";
import { QURAN_PAGE_COUNT, QURAN_SURAHS, getQuranPage, getQuranVerse } from "../quran";
import { arabicDigits, parseQuranRef, quranRef, type MemorizeKind, type Plan, type Unit } from "./plan";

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
    const r = parseQuranRef(plan.ref);
    if (!r) return null;
    const verses = surahVerses(r.surah);
    const chosen = verses.filter((v) => v.ayah >= r.from + unit.start && v.ayah <= r.from + unit.end);
    if (!chosen.length) return null;
    const basmala = chosen[0].ayah === 1 && r.surah !== 1 && r.surah !== 9;
    const audio = chosen.map((v) => ({ surah: r.surah, ayah: v.ayah }));
    if (basmala) audio.unshift({ surah: 1, ayah: 1 });
    return {
      text: chosen.map((v) => `${v.text} ﴿${arabicDigits(v.ayah)}﴾`).join(" "),
      basmala,
      audio,
      source: `القرآن الكريم، سورة ${QURAN_SURAHS.find((s) => s.id === r.surah)?.name ?? ""}`,
    };
  }
  const src = textOf(plan.kind, plan.ref);
  if (!src) return null;
  return { text: wordsOf(src.text).slice(unit.start, unit.end + 1).join(" "), basmala: false, audio: [], source: src.source };
}
