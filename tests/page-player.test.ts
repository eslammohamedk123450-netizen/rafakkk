import { describe, expect, it } from "vitest";
import { AYAH_RECITERS, ayahAudioUrl, folderKbps, nextPlayStep, pageImageUrl } from "../lib/quran/page-player";

describe("تشغيل صفحة المصحف", () => {
  it("روابط الآية والصفحة", () => {
    expect(ayahAudioUrl("Alafasy_64kbps", 2, 255)).toBe("https://everyayah.com/data/Alafasy_64kbps/002255.mp3");
    expect(pageImageUrl(7)).toBe("https://files.quran.app/hafs/madani/width_1024/page007.png");
    expect(folderKbps("Minshawy_Murattal_128kbps")).toBe(128);
    expect(AYAH_RECITERS.length).toBeGreaterThan(3);
  });
  it("الآية التالية ثم التكرار ثم تقليب الصفحة", () => {
    const cfg = { repeat: 2, autoTurn: true };
    expect(nextPlayStep({ page: 5, index: 0, pass: 1 }, cfg, 3)).toEqual({ page: 5, index: 1, pass: 1 });
    expect(nextPlayStep({ page: 5, index: 2, pass: 1 }, cfg, 3)).toEqual({ page: 5, index: 0, pass: 2 });
    expect(nextPlayStep({ page: 5, index: 2, pass: 2 }, cfg, 3)).toEqual({ page: 6, index: 0, pass: 1 });
  });
  it("بلا تقليب تتوقف عند نهاية الصفحة وعند آخر المصحف", () => {
    expect(nextPlayStep({ page: 5, index: 2, pass: 1 }, { repeat: 1, autoTurn: false }, 3)).toBeNull();
    expect(nextPlayStep({ page: 604, index: 0, pass: 1 }, { repeat: 1, autoTurn: true }, 1)).toBeNull();
  });
});
