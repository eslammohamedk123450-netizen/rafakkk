import type { BookPack } from "./types";
import { pilotHadithPack } from "./packs/pilot-hadith";

export const LIBRARY_PACKS: BookPack[] = [pilotHadithPack];

export function getPack(id: string): BookPack | undefined {
  return LIBRARY_PACKS.find((pack) => pack.id === id);
}

export function listPacks(): BookPack[] {
  return LIBRARY_PACKS;
}

const LATIN_PATTERN = /[A-Za-z]/;

export function validatePack(pack: BookPack): string[] {
  const errors: string[] = [];
  if (pack.schemaVersion !== 1) errors.push("schemaVersion must be 1");

  const ids = new Set<string>();
  for (const entry of pack.entries ?? []) {
    if (ids.has(entry.id)) errors.push(`duplicate entry id: ${entry.id}`);
    ids.add(entry.id);
    if (!entry.text?.trim()) errors.push(`empty text: ${entry.id}`);
    if (!entry.reference?.trim()) errors.push(`empty reference: ${entry.id}`);

    const visibleFields = [entry.title, entry.text, entry.reference, entry.narrator, entry.chapter];
    if (visibleFields.some((value) => value != null && LATIN_PATTERN.test(value))) {
      errors.push(`Latin characters found: ${entry.id}`);
    }
  }
  return errors;
}
