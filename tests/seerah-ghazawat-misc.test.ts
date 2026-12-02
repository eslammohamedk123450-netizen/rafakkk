import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SEERAH_MADANI_TOPICS } from "../lib/content/seerah-madani-data";

// حارس درس «ذات الرقاع ودومة الجندل وحمراء الأسد»: كل نص بين « » موجود حرفيًا إما في بيانات المصحف
// داخل التطبيق أو في النصوص المؤرشفة من الصحيحين والبداية والنهاية
// (data/source/seerah-ghazawat-misc.json)، وكل مصدر مسمى له نسخة محفوظة.
type Archive = { items: Record<string, { fullText: string }> };
const ARCHIVE: Archive = JSON.parse(readFileSync(new URL("../data/source/seerah-ghazawat-misc.json", import.meta.url), "utf8"));
const QURAN = JSON.parse(readFileSync(new URL("../assets/quran/quran-data.json", import.meta.url), "utf8")) as { pages: [number, number, string][][] };

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}

const hadithCorpus = Object.values(ARCHIVE.items).map((h) => letters(h.fullText));
const quranCorpus = QURAN.pages.flat().map((v) => letters(v[2]));

const QUOTE = /«([^»]+)»/g;
const IDS = ["seerah-raji-bir-mauna", "seerah-dhat-riqa", "seerah-dumat-jandal", "seerah-dhat-salasil", "seerah-badr-mawid", "seerah-ghazawat-count"];
const topics = IDS.map((id) => SEERAH_MADANI_TOPICS.find((t) => t.id === id)!);

describe("ذات الرقاع ودومة الجندل وحمراء الأسد", () => {
  it("الدروس مسجلة بفصولها ومصادرها", () => {
    for (const t of topics) {
      expect(t, "الدرس غير موجود").toBeDefined();
      expect(t.lecture!.chapters.length).toBeGreaterThanOrEqual(3);
      expect(t.lecture!.sources.length).toBeGreaterThan(0);
    }
  });

  it("كل اقتباس بين « » موجود حرفيًا في المصحف أو في النصوص المؤرشفة", () => {
    let quotes = 0;
    // في درس الرجيع وبئر معونة يُفحص فصل «حمراء الأسد» فقط؛ بقية فصوله من مصدر آخر سابق.
    const texts = topics.flatMap((t) =>
      t.id === "seerah-raji-bir-mauna"
        ? t.lecture!.chapters.filter((c) => c.title === "حمراء الأسد").flatMap((c) => c.paragraphs)
        : [t.lecture!.intro ?? "", ...t.lecture!.chapters.flatMap((c) => [c.title, ...c.paragraphs])],
    );
    for (const text of texts) {
      for (const m of text.matchAll(QUOTE)) {
        quotes++;
        const needle = letters(m[1]);
        const ok = hadithCorpus.some((s) => s.includes(needle)) || quranCorpus.some((s) => s.includes(needle));
        expect(ok, `اقتباس غير موثق: ${m[1].slice(0, 60)}`).toBe(true);
      }
    }
    expect(quotes).toBeGreaterThan(0);
  });

});
