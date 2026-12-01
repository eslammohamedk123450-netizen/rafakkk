import type { BookPack, BookEntry } from "./types";
import { normalizeArabic } from "./normalize";

export function searchEntries(pack: BookPack, query: string): BookEntry[] {
  const normalizedQuery = normalizeArabic(query);
  if (!normalizedQuery) return pack.entries;

  const words = normalizedQuery.split(" ").filter(Boolean);
  return pack.entries.filter((entry) => {
    const searchable = normalizeArabic(
      [entry.text, entry.title, entry.narrator, entry.chapter].filter(Boolean).join(" "),
    );
    return words.every((word) => searchable.includes(word));
  });
}
