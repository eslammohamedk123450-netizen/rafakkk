import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SEERAH_MADANI_TOPICS } from "../lib/content/seerah-madani-data";

// حارس درس «الشباب في الغزوات»: كل نص بين « » موجود حرفيًا إما في بيانات المصحف
// داخل التطبيق أو في النصوص المؤرشفة من الصحيحين والبداية والنهاية
// (data/source/seerah-shabab-ghazawat.json)، وكل مصدر مسمى له نسخة محفوظة.
type Archive = { items: Record<string, { fullText: string }> };
const ARCHIVE: Archive = JSON.parse(readFileSync(new URL("../data/source/seerah-shabab-ghazawat.json", import.meta.url), "utf8"));
const QURAN = JSON.parse(readFileSync(new URL("../assets/quran/quran-data.json", import.meta.url), "utf8")) as { pages: [number, number, string][][] };

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}

const hadithCorpus = Object.values(ARCHIVE.items).map((h) => letters(h.fullText));
const quranCorpus = QURAN.pages.flat().map((v) => letters(v[2]));

const QUOTE = /«([^»]+)»/g;
const topic = SEERAH_MADANI_TOPICS.find((t) => t.id === "seerah-shabab-ghazawat")!;

describe("الشباب في الغزوات", () => {
  it("الدرس مسجل في العهد المدني بفصوله ومصادره", () => {
    expect(topic, "الدرس غير موجود").toBeDefined();
    expect(topic.lecture!.chapters.length).toBeGreaterThanOrEqual(6);
    expect(topic.lecture!.sources.length).toBeGreaterThan(0);
  });

  it("كل اقتباس بين « » موجود حرفيًا في المصحف أو في النصوص المؤرشفة", () => {
    let quotes = 0;
    const texts = [topic.lecture!.intro ?? "", ...topic.lecture!.chapters.flatMap((c) => [c.title, ...c.paragraphs])];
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

  it("المصادر المذكورة من البخاري ومسلم والبداية والنهاية لها نصوص مؤرشفة", () => {
    const keys = Object.keys(ARCHIVE.items);
    for (const s of topic.lecture!.sources) {
      if (s.startsWith("البداية والنهاية")) {
        expect(keys.some((k) => k.startsWith("البداية والنهاية") && k.includes(s.replace(/^البداية والنهاية لابن كثير، */, ""))), s).toBe(true);
        continue;
      }
      for (const m of s.matchAll(/حديث ([٠-٩]+)/g)) {
        expect(keys.some((k) => k.includes("حديث " + m[1]) && k.startsWith(s.split(":")[0])), s + " -> " + m[1]).toBe(true);
      }
    }
  });
});
