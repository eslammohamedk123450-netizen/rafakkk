import { HADITHS, formatHadithReference } from "../content/hadith-data";
import { QURAN_SURAHS, getQuranVerse, getSurahName } from "../quran";
import { entryId, quranRef } from "./plan";

export type MemorizeCandidate = { kind: "hadith" | "dhikr" | "quran"; ref: string; title: string; text: string; source: string };

export function hadithCandidates(): MemorizeCandidate[] {
  return HADITHS.map((h) => ({
    kind: "hadith" as const,
    ref: h.id,
    title: `${h.category}: ${h.text.split(/\s+/).slice(0, 5).join(" ")}…`,
    text: h.text,
    source: formatHadithReference(h),
  }));
}

export function quranCandidate(surah: number, from: number, to: number): MemorizeCandidate | null {
  const info = QURAN_SURAHS.find((s) => s.id === surah);
  if (!info || !Number.isInteger(from) || !Number.isInteger(to) || from < 1 || to < from || to > info.verseCount || to - from > 19) return null;
  const parts: string[] = [];
  for (let n = from; n <= to; n++) {
    const verse = getQuranVerse(surah, n);
    if (!verse) return null;
    parts.push(verse.text);
  }
  const name = getSurahName(surah);
  const range = from === to ? `الآية ${from.toLocaleString("ar-EG")}` : `الآيات ${from.toLocaleString("ar-EG")} إلى ${to.toLocaleString("ar-EG")}`;
  return { kind: "quran", ref: quranRef(surah, from, to), title: `سورة ${name}، ${range}`, text: parts.join(" "), source: `القرآن الكريم، سورة ${name}` };
}

export function resolveEntryText(id: string, dhikrText?: (ref: string) => { text: string; source: string } | undefined): { text: string; source: string } | undefined {
  const [kind, ...rest] = id.split(":");
  const ref = rest.join(":");
  if (kind === "hadith") {
    const h = HADITHS.find((x) => entryId("hadith", x.id) === id);
    return h ? { text: h.text, source: formatHadithReference(h) } : undefined;
  }
  if (kind === "quran") {
    const m = /^(\d+):(\d+)-(\d+)$/.exec(ref);
    const c = m ? quranCandidate(Number(m[1]), Number(m[2]), Number(m[3])) : null;
    return c ? { text: c.text, source: c.source } : undefined;
  }
  return dhikrText?.(ref);
}
