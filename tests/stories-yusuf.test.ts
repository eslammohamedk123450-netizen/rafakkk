import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { STORIES } from "../lib/content/stories-data";

const quran = JSON.parse(readFileSync(new URL("../assets/quran/quran-data.json", import.meta.url), "utf8")) as {
  pages: [number, number, string][][];
};
const tafsir = JSON.parse(readFileSync(new URL("../data/tafsir-saadi-surah-12.json", import.meta.url), "utf8")) as {
  verses: Record<string, string>;
};
const yusuf = STORIES.find((story) => story.id === "yusuf")!;
const normalizeWhitespace = (value: string) => value.replace(/\s+/gu, " ").trim();
const expectedKeys = Array.from({ length: 98 }, (_, index) => `12:${index + 4}`);
const expectedRanges = [
  [4, 6], [7, 10], [11, 18], [19, 22], [23, 29], [30, 35], [36, 42],
  [43, 50], [51, 57], [58, 68], [69, 82], [83, 93], [94, 101],
];

const quranByKey = new Map<string, string>();
for (const page of quran.pages) {
  for (const [surah, ayah, text] of page) {
    if (surah === 12) quranByKey.set(`12:${ayah}`, text);
  }
}

function splitPage(text: string) {
  const parts = text.split("\n\nالشرح\n\n");
  expect(parts).toHaveLength(2);
  return {
    ayat: parts[0].split("\n"),
    explanations: parts[1].split("\n"),
  };
}

describe("قصة يوسف النصية", () => {
  it("يغطي الآيات ٤–١٠١ بالترتيب دون نقص أو تكرار، وبنص القرآن الحرفي", () => {
    const parsed = yusuf.pages.map((page) => splitPage(page.text));
    const actualAyat = parsed.flatMap((page) => page.ayat);
    expect(actualAyat).toHaveLength(expectedKeys.length);
    actualAyat.forEach((text, index) => {
      expect(normalizeWhitespace(text)).toBe(normalizeWhitespace(quranByKey.get(expectedKeys[index]) ?? ""));
    });
  });

  it("يحتوي كل شرح على النص الحرفي للآيات نفسها من ملف البيانات الثابت", () => {
    let offset = 0;
    for (const page of yusuf.pages) {
      const parsed = splitPage(page.text);
      expect(parsed.explanations).toHaveLength(parsed.ayat.length);
      parsed.explanations.forEach((text, pageIndex) => {
        const key = expectedKeys[offset + pageIndex];
        expect(text).toBe(tafsir.verses[key]);
      });
      offset += parsed.ayat.length;
    }
    expect(offset).toBe(expectedKeys.length);
  });

  it("يحافظ على المديات الأصلية، ويقسّم الصفحات عند حدود الآيات تحت ٢٥٠٠ حرف", () => {
    let offset = 0;
    for (const page of yusuf.pages) {
      expect(page.text.length).toBeLessThanOrEqual(2500);
      const parsed = splitPage(page.text);
      const pageKeys = expectedKeys.slice(offset, offset + parsed.ayat.length);
      const numbers = pageKeys.map((key) => Number(key.split(":")[1]));
      expect(expectedRanges.some(([start, end]) => numbers.every((n) => n >= start && n <= end))).toBe(true);
      offset += parsed.ayat.length;
    }
    expect(yusuf.pages).toHaveLength(35);
    expect(offset).toBe(98);
  });

  it("لا يعرض اسم المؤلف أو روابط أو وسوم مصدر في صفحات القراءة", () => {
    for (const page of yusuf.pages) {
      expect(page.text).not.toMatch(/السعدي|https?:\/\/|www\./iu);
      expect(page.text).not.toMatch(/(^|[\s،؛])تفسير(?=$|[\s،؛])/u);
      expect(page.text).not.toContain("المصادر");
    }
  });

  it("لا تستخدم قصة يوسف مشاهد، ولا تستدعي شاشة القراءة StoryScene", () => {
    for (const page of yusuf.pages) expect("scene" in page).toBe(false);
    const screen = readFileSync(new URL("../app/islamic-stories.tsx", import.meta.url), "utf8");
    expect(screen).not.toContain("StoryScene");
  });
});
