import gharibPayload from "../../assets/quran/gharib.json";

/** [startWord, wordCount, meaning, bookIndex]; word positions count only real words (see wordCounts below). */
export type GharibEntry = [number, number, string, number];

const gharib = (gharibPayload as unknown as { v: Record<string, GharibEntry[]> }).v;

export const GHARIB_BOOKS = [
  { name: "السراج في بيان غريب القرآن", author: "محمد بن عبد العزيز الخضيري" },
  { name: "كلمات القرآن", author: "حسنين محمد مخلوف" },
] as const;

const MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640\u200C\u200D]/g;

/** Same normalisation the build script uses: no diacritics, alef or hamza forms; only the Arabic letters left. */
export function wordSkeleton(word: string): string {
  return word
    .replace(MARKS, "")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[اٱأإآءٲ]/g, "")
    .replace(/[^\u0621-\u064A]/g, "");
}

export function getAyahGharib(surah: number, ayah: number): GharibEntry[] {
  return gharib[`${surah}:${ayah}`] ?? [];
}

export type VersePart = { text: string; entry: GharibEntry | null };

/**
 * Splits a verse into parts: a run of words covered by one entry becomes one part with that entry, any other text
 * (plain words and waqf signs) stays in parts without an entry. Joining the parts with "" gives back the verse.
 */
export function splitVerse(text: string, entries: GharibEntry[]): VersePart[] {
  const raw = text.split(" ");
  const wordIndex: number[] = [];
  let counted = 0;
  for (const token of raw) wordIndex.push(wordSkeleton(token) ? counted++ : -1);
  const parts: VersePart[] = [];
  const push = (value: string, entry: GharibEntry | null) => {
    const last = parts[parts.length - 1];
    if (!entry && last && !last.entry) last.text += value;
    else parts.push({ text: value, entry });
  };
  let i = 0;
  while (i < raw.length) {
    const entry = wordIndex[i] >= 0 ? entries.find((e) => wordIndex[i] === e[0]) ?? null : null;
    if (entry) {
      let j = i;
      let seen = 0;
      const pieces: string[] = [];
      while (j < raw.length && seen < entry[1]) {
        pieces.push(raw[j]);
        if (wordIndex[j] >= 0) seen += 1;
        j += 1;
      }
      push(pieces.join(" "), entry);
      if (j < raw.length) push(" ", null);
      i = j;
    } else {
      push(raw[i] + (i < raw.length - 1 ? " " : ""), null);
      i += 1;
    }
  }
  return parts;
}

export function countWords(text: string): number {
  return text.split(" ").filter((token) => wordSkeleton(token)).length;
}
