import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HADITHS, formatHadithReference } from "../lib/content/hadith-data";
import { normalizeArabic } from "../lib/library/normalize";
import { searchEntries } from "../lib/library/search";
import { LIBRARY_PACKS, getPack, listPacks, validatePack } from "../lib/library/registry";
import type { BookPack } from "../lib/library/types";

const hasLatin = /[A-Za-z]/;
const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

// Same JSX-aware scan used by the Arabic-visible-text suite.
function withoutJsxExpressions(source: string): string {
  let output = "";
  let depth = 0;
  let quote: "'" | '"' | "`" | null = null;
  let escaped = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (depth > 0) {
      if (quote) {
        if (escaped) escaped = false;
        else if (char === "\\") escaped = true;
        else if (char === quote) quote = null;
        continue;
      }
      if (char === "'" || char === '"' || char === "`") { quote = char; continue; }
      if (char === "{") depth++;
      else if (char === "}") depth--;
      continue;
    }
    if (char === "{") { depth = 1; continue; }
    output += char;
  }
  return output;
}

describe("library engine pilot", () => {
  const pack = LIBRARY_PACKS[0];

  it("normalizes Arabic marks, letter variants, digits, and whitespace", () => {
    expect(normalizeArabic("  أَإِآ ـ ى ي ة ه ١٢٣ 123 ۱۲۳  ")).toBe("ااا ي ي ه ه 123 123 123");
    expect(normalizeArabic("الصَّلَاة")).toBe("الصلاه");
  });

  it("searches marked text, applies AND semantics, and handles empty/missing queries", () => {
    const markedPack: BookPack = {
      ...pack,
      entries: [{ id: "marked", text: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ", narrator: "عُمَر", reference: "مرجع" }],
    };
    expect(searchEntries(markedPack, "إِنَّمَا")).toHaveLength(1);
    expect(searchEntries(pack, "عمر النيات")).toContain(pack.entries[0]);
    expect(searchEntries(pack, "عمر الصلاة")).toEqual([]);
    expect(searchEntries(pack, "")).toEqual(pack.entries);
    expect(searchEntries(pack, "كلمةغيرموجودة")).toEqual([]);
    expect(searchEntries(pack, "الصلاه").length).toBeGreaterThan(0);
    expect(searchEntries(pack, "الصلاه").every((entry) => entry.chapter === "الصلاة" || entry.text.includes("الصَّلاَة") || entry.text.includes("الصلاة"))).toBe(true);
  });

  it("exposes a valid pilot pack with exact source fidelity for every hadith", () => {
    expect(getPack("pilot-hadith")).toBe(pack);
    expect(listPacks()).toEqual([pack]);
    expect(validatePack(pack)).toEqual([]);
    const graded = HADITHS.filter((hadith) => hadith.grade);
    expect(pack.entries).toHaveLength(graded.length);
    pack.entries.forEach((entry, index) => {
      const source = graded[index];
      expect(entry.text).toBe(source.text);
      expect(entry.narrator).toBe(source.narrator);
      expect(entry.grade).toBe(source.grade);
      expect(entry.reference).toBe(formatHadithReference(source));
      expect(["صحيح", "حسن", "حسن صحيح"]).toContain(entry.grade);
    });
  });

  it("reports invalid schema, duplicate IDs, empty text, and Latin visible fields", () => {
    const invalid = {
      ...pack,
      schemaVersion: 2,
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

  it("keeps library screens free of visible Latin text and HTTP links", () => {
    const screens = ["../app/library/index.tsx", "../app/library/[bookId].tsx"];
    const propPattern = /\b(?:title|subtitle|label|placeholder|accessibilityLabel|sourceLabel|credit)\s*=\s*"([^"]*)"/g;
    const textPattern = />([^<>{}\n]+)</g;
    for (const path of screens) {
      const source = read(path);
      const jsx = withoutJsxExpressions(source);
      const visible = [
        ...[...source.matchAll(propPattern)].map((match) => match[1]),
        ...[...jsx.matchAll(textPattern)].map((match) => match[1].trim()).filter(Boolean),
      ];
      for (const value of visible) expect(value, path).not.toMatch(hasLatin);
      expect(source, path).not.toMatch(/https?:\/\//i);
    }
  });
});
