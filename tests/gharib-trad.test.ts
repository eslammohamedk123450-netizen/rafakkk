import { describe, expect, it } from "vitest";
import archive from "../data/source/gharib-trad-quranpedia.json";
import tradPayload from "../assets/quran/gharib-trad.json";
import { getAyahGharib, wordSkeleton, type GharibEntry } from "../lib/quran/gharib";
import { getTradDetail, GHARIB_TRAD_BOOKS } from "../lib/quran/gharib-trad";
import { getQuranVerse } from "../lib/quran";
import { uiAr } from "../lib/i18n/ui-ar";
import { uiEn } from "../lib/i18n/ui-en";

type ArchiveWord = { text: string; meaning: string };
const arch = archive as unknown as {
  books: Record<string, { name: string; author: string }>;
  verses: Record<string, Record<string, ArchiveWord[]>>;
};
const payload = (tradPayload as unknown as { v: Record<string, GharibEntry[]> }).v;
const BOOK_IDS = ["208", "327"];

describe("غريب القرآن، التفصيل التراثي", () => {
  it("أسماء الكتب تطابق الأرشيف", () => {
    GHARIB_TRAD_BOOKS.forEach((book, index) => {
      expect(arch.books[BOOK_IDS[index]].name).toBe(book.name);
      expect(arch.books[BOOK_IDS[index]].author).toBe(book.author);
    });
  });

  it("كل معنى منقول حرفيًا من الكتاب نفسه وعبارته في كلمات الآية", () => {
    let checked = 0;
    for (const [key, entries] of Object.entries(payload)) {
      const [surah, ayah] = key.split(":").map(Number);
      const words = getQuranVerse(surah, ayah)!.text.split(" ").filter((token) => wordSkeleton(token));
      for (const [start, length, meaning, book] of entries) {
        expect(start + length, key).toBeLessThanOrEqual(words.length);
        const source = (arch.verses[key]?.[BOOK_IDS[book]] ?? []).filter((word) => word.meaning.trim() === meaning);
        expect(source.length, `${key} ${meaning}`).toBeGreaterThan(0);
        const covered = wordSkeleton(words.slice(start, start + length).join(" "));
        expect(source.some((word) => covered.includes(wordSkeleton(word.text))), key).toBe(true);
        checked += 1;
      }
    }
    expect(checked).toBeGreaterThan(6000);
  });

  it("التفصيل يُعرض للكلمة المعلّمة بالنسخة المبسطة عند التقاطع", () => {
    let withDetail = 0;
    for (const key of ["1:2", "2:2", "2:10"]) {
      const [surah, ayah] = key.split(":").map(Number);
      for (const entry of getAyahGharib(surah, ayah)) {
        for (const item of getTradDetail(surah, ayah, entry)) {
          expect(item[0] < entry[0] + entry[1] && entry[0] < item[0] + item[1]).toBe(true);
          withDetail += 1;
        }
      }
    }
    expect(withDetail).toBeGreaterThan(0);
  });

  it("نصوص الواجهة", () => {
    for (const key of ["moreDetail", "lessDetail"]) {
      const full = `reader.gharib.${key}`;
      expect((uiAr as Record<string, string>)[full]).toBeTruthy();
      expect((uiEn as Record<string, string>)[full]).toBeTruthy();
    }
  });
});
