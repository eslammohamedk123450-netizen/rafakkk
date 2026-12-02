import { describe, expect, it } from "vitest";
import { QURAN_SURAHS } from "../lib/quran";
import { AYAH_AUDIO_RECITERS, REPEAT_OPTIONS, ayahAudioUrl, globalAyahNumber } from "../lib/quran/ayah-audio";

describe("تكرار الآية بصوت القارئ", () => {
  it("رقم الآية العالمي يبدأ من الفاتحة", () => {
    expect(globalAyahNumber(1, 1)).toBe(1);
    expect(globalAyahNumber(1, 7)).toBe(7);
    expect(globalAyahNumber(2, 1)).toBe(8);
  });

  it("آخر آية في المصحف رقمها 6236", () => {
    const lastSurah = QURAN_SURAHS.find((s) => s.id === 114)!;
    expect(globalAyahNumber(114, lastSurah.verseCount)).toBe(6236);
  });

  it("آية الكرسي رقمها العالمي معروف: 262", () => {
    expect(globalAyahNumber(2, 255)).toBe(262);
  });

  it("مدخلات غير صالحة ترجع null", () => {
    expect(globalAyahNumber(200, 1)).toBeNull();
    expect(globalAyahNumber(1, 8)).toBeNull();
    expect(globalAyahNumber(1, 0)).toBeNull();
    expect(ayahAudioUrl("ar.alafasy", 1, 8)).toBeNull();
  });

  it("رابط الصوت يتبع نسق الشبكة", () => {
    expect(ayahAudioUrl("ar.alafasy", 2, 255)).toBe("https://cdn.islamic.network/quran/audio/128/ar.alafasy/262.mp3");
  });

  it("كل قارئ له مفتاح ترجمة عربي وإنجليزي", async () => {
    const { uiAr } = await import("../lib/i18n/ui-ar");
    const { uiEn } = await import("../lib/i18n/ui-en");
    for (const reciter of AYAH_AUDIO_RECITERS) {
      const key = `repeat.reciter.${reciter.id}` as keyof typeof uiAr;
      expect(uiAr[key], key).toBeTruthy();
      expect(uiEn[key], key).toBeTruthy();
    }
    expect(REPEAT_OPTIONS.length).toBeGreaterThanOrEqual(2);
  });
});
