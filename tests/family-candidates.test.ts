import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getQuranVerse } from "../lib/quran";

const read = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const candidates = read("../data/family-parents-candidates.json");
const BOOKS = ["bukhari", "muslim", "abudawud", "tirmidhi", "nasai", "ibnmajah"] as const;
const sources = Object.fromEntries(BOOKS.map((book) => [book, read(`../data/source/${book}.json`)]));

describe("مرشحو بر الوالدين", () => {
  it("كل حديث له كتاب ورقم ونص ودرجات", () => {
    expect(candidates.hadiths.length).toBeGreaterThan(0);
    for (const item of candidates.hadiths) {
      expect(BOOKS).toContain(item.book);
      expect(typeof item.hadithnumber).toBe("number");
      expect(item.text.trim().length).toBeGreaterThan(0);
      expect(Array.isArray(item.grades)).toBe(true);
      expect(item.reference).toBeDefined();
    }
  });

  it("النص والدرجات موجودان حرفيا في data/source", () => {
    for (const item of candidates.hadiths) {
      const source = sources[item.book].hadiths.find(
        (entry: { hadithnumber: number }) => entry.hadithnumber === item.hadithnumber,
      );
      expect(source, `${item.book} ${item.hadithnumber}`).toBeDefined();
      expect(source.text).toBe(item.text);
      expect(source.grades ?? []).toEqual(item.grades);
    }
  });

  it("كل آية مطابقة لبيانات المصحف", () => {
    expect(candidates.ayat).toHaveLength(15);
    for (const item of candidates.ayat) {
      expect(getQuranVerse(item.surah, item.ayah)?.text).toBe(item.text);
    }
  });

  it("حكم الصحيحين لا يظهر إلا للبخاري ومسلم", () => {
    for (const item of candidates.hadiths) {
      const isSahihayn = item.gradeVerdict === "الصحيحين";
      expect(isSahihayn).toBe(item.book === "bukhari" || item.book === "muslim");
    }
  });
});
