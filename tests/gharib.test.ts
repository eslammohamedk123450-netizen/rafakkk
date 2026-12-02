import { describe, expect, it } from "vitest";
import archive from "../data/source/gharib-quranpedia.json";
import gharibPayload from "../assets/quran/gharib.json";
import { countWords, getAyahGharib, GHARIB_BOOKS, splitVerse, wordSkeleton, type GharibEntry } from "../lib/quran/gharib";
import { getQuranVerse } from "../lib/quran";
import { uiAr } from "../lib/i18n/ui-ar";
import { uiEn } from "../lib/i18n/ui-en";

type ArchiveWord = { text: string; meaning: string };
const arch = archive as unknown as {
  books: Record<string, { name: string; author: string }>;
  verses: Record<string, Record<string, ArchiveWord[]>>;
};
const payload = (gharibPayload as unknown as { v: Record<string, GharibEntry[]> }).v;
const BOOK_IDS = ["491", "1424"];

describe("غريب القرآن", () => {
  it("أسماء الكتب في الواجهة تطابق الأرشيف", () => {
    GHARIB_BOOKS.forEach((book, index) => {
      expect(arch.books[BOOK_IDS[index]].name).toBe(book.name);
      expect(arch.books[BOOK_IDS[index]].author).toBe(book.author);
    });
  });

  it("كل معنى منقول حرفيًا من الكتاب نفسه وعبارته موجودة في كلمات الآية", () => {
    let checked = 0;
    for (const [key, entries] of Object.entries(payload)) {
      const [surah, ayah] = key.split(":").map(Number);
      const verse = getQuranVerse(surah, ayah);
      expect(verse, key).not.toBeNull();
      const words = verse!.text.split(" ").filter((token) => wordSkeleton(token));
      expect(countWords(verse!.text)).toBe(words.length);
      let previousEnd = -1;
      for (const [start, length, meaning, book] of entries) {
        expect(meaning.trim().length, key).toBeGreaterThan(0);
        expect(start, key).toBeGreaterThan(previousEnd - 1);
        expect(start + length, key).toBeLessThanOrEqual(words.length);
        previousEnd = start + length;
        const source = (arch.verses[key]?.[BOOK_IDS[book]] ?? []).filter((word) => word.meaning.trim() === meaning);
        expect(source.length, `${key} ${meaning}`).toBeGreaterThan(0);
        const covered = wordSkeleton(words.slice(start, start + length).join(" "));
        const ok = source.some((word) => covered.includes(wordSkeleton(word.text)));
        expect(ok, `${key} ${words.slice(start, start + length).join(" ")} / ${meaning}`).toBe(true);
        checked += 1;
      }
    }
    expect(checked).toBeGreaterThan(7000);
  });

  it("تقسيم الآية يعيد النص كما هو وتظهر كل كلمة غريبة في جزء مستقل", () => {
    for (const [key, entries] of Object.entries(payload)) {
      const [surah, ayah] = key.split(":").map(Number);
      const text = getQuranVerse(surah, ayah)!.text;
      const parts = splitVerse(text, entries);
      expect(parts.map((part) => part.text).join(""), key).toBe(text);
      expect(parts.filter((part) => part.entry).length, key).toBe(entries.length);
    }
  });

  it("أمثلة: الفاتحة والبقرة", () => {
    const parts = splitVerse(getQuranVerse(1, 7)!.text, getAyahGharib(1, 7));
    const marked = parts.filter((part) => part.entry).map((part) => wordSkeleton(part.text));
    expect(marked).toEqual([wordSkeleton("غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ"), wordSkeleton("ٱلضَّآلِّينَ")]);
    expect(getAyahGharib(2, 10)[0][2]).toContain("نِفَاقٌ");
  });

  it("نصوص الواجهة موجودة بالعربية والإنجليزية", () => {
    for (const key of ["title", "source", "show", "hide", "close"] as const) {
      const full = `reader.gharib.${key}` as keyof typeof uiAr;
      expect(uiAr[full]).toBeTruthy();
      expect(uiEn[full as keyof typeof uiEn]).toBeTruthy();
    }
  });
});
