import { describe, expect, it } from "vitest";
import { normalizeArabic } from "../lib/library/normalize";
import { searchEntries } from "../lib/library/search";
import { LIBRARY_PACKS, getPack, listPacks, validatePack } from "../lib/library/registry";
import type { BookPack } from "../lib/library/types";

describe("library engine pilot", () => {
  const pack = LIBRARY_PACKS[0];

  it("normalizes Arabic variants, marks, spaces, and digit styles", () => {
    expect(normalizeArabic("  أَإآ ـ ى ة ١٢٣ 123 ۱۲۳  ")).toBe("ااا ي ه 123 123 123");
  });

  it("exposes the pilot through the registry and validates it", () => {
    expect(getPack("pilot-hadith")).toBe(pack);
    expect(listPacks()).toEqual([pack]);
    expect(validatePack(pack)).toEqual([]);
    expect(pack.entries).toHaveLength(46);
  });

  it("searches by all words across text and metadata without reordering", () => {
    const all = searchEntries(pack, "");
    expect(all).toEqual(pack.entries);
    const first = pack.entries[0];
    expect(searchEntries(pack, "عمر النيات")).toContain(first);
    expect(searchEntries(pack, "عمر الصلاة")).toEqual([]);
  });

  it("reports invalid schema, duplicate IDs, empty fields, and Latin text", () => {
    const invalid = {
      schemaVersion: 2,
      ...pack,
      entries: [
        { id: "x", text: "", reference: "", title: "Hello" },
        { id: "x", text: "نص", reference: "مرجع" },
      ],
    } as unknown as BookPack;
    const errors = validatePack(invalid);
    expect(errors.some((error) => error.includes("schemaVersion"))).toBe(true);
    expect(errors.some((error) => error.includes("duplicate entry id"))).toBe(true);
    expect(errors.some((error) => error.includes("empty text"))).toBe(true);
    expect(errors.some((error) => error.includes("empty reference"))).toBe(true);
    expect(errors.some((error) => error.includes("Latin characters"))).toBe(true);
  });
});
