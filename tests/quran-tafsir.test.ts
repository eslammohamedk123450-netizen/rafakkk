import { describe, expect, it } from "vitest";
import { getAyahTafsir } from "../lib/quran/tafsir";
import { getQuranPage, QURAN_PAGE_COUNT, QURAN_SURAHS } from "../lib/quran";

describe("تفسير الآيات في المصحف", () => {
  it("لكل آية في المصحف تفسير غير فارغ", () => {
    let count = 0;
    for (let p = 1; p <= QURAN_PAGE_COUNT; p++) {
      for (const v of getQuranPage(p)) {
        expect((getAyahTafsir(v.surah, v.ayah) ?? "").length).toBeGreaterThan(5);
        count++;
      }
    }
    expect(count).toBe(6236);
  });
  it("عدد الآيات يطابق كل سورة", () => {
    for (const s of QURAN_SURAHS) {
      expect(getAyahTafsir(s.id, s.verseCount)).toBeTruthy();
      expect(getAyahTafsir(s.id, s.verseCount + 1)).toBeNull();
    }
  });
});
