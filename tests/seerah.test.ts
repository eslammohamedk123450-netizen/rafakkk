import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SEERAH_SECTIONS } from "../lib/content/seerah-sections";
import { SEERAH_MAKKI_TOPICS } from "../lib/content/seerah-data";

// حارس قسم السيرة النبوية: كل نص بين « » داخل الدروس موجود حرفيًا إما في بيانات المصحف
// داخل التطبيق أو في النسخ المؤرشفة من صحيحي البخاري ومسلم (data/source/seerah-hadith.json).
type HadithArchive = { items: Record<string, { fullText: string }> };
const HADITH: HadithArchive = JSON.parse(readFileSync(new URL("../data/source/seerah-hadith.json", import.meta.url), "utf8"));
const QURAN = JSON.parse(readFileSync(new URL("../assets/quran/quran-data.json", import.meta.url), "utf8")) as { pages: [number, number, string][][] };

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}

const hadithCorpus = Object.values(HADITH.items).map((h) => letters(h.fullText));
const quranCorpus = QURAN.pages.flat().map((v) => letters(v[2]));

const QUOTE = /«([^»]+)»/g;

describe("السيرة النبوية", () => {
  it("قسم العهد المكي مسجل وفيه درساه", () => {
    expect(SEERAH_SECTIONS.map((s) => s.id)).toContain("seerah-makki");
    expect(SEERAH_MAKKI_TOPICS.map((t) => t.id)).toEqual(["seerah-jahiliyyah", "seerah-mawlid", "seerah-dawah", "seerah-hisab"]);
    for (const t of SEERAH_MAKKI_TOPICS) expect(t.lecture, t.id).toBeDefined();
  });

  it("كل اقتباس بين « » موجود حرفيًا في المصحف أو في نسخ البخاري ومسلم المؤرشفة", () => {
    let quotes = 0;
    for (const t of [...SEERAH_MAKKI_TOPICS]) {
      const texts = [t.lecture!.intro ?? "", ...t.lecture!.chapters.flatMap((c) => [c.title, ...c.paragraphs])];
      for (const text of texts) {
        for (const m of text.matchAll(QUOTE)) {
          quotes++;
          const needle = letters(m[1]);
          const ok = hadithCorpus.some((s) => s.includes(needle)) || quranCorpus.some((s) => s.includes(needle));
          expect(ok, `${t.id}: اقتباس غير موثق: ${m[1].slice(0, 60)}`).toBe(true);
        }
      }
    }
    expect(quotes).toBeGreaterThan(0);
  });

  it("المصادر المذكورة من البخاري ومسلم لها نسخة مؤرشفة", () => {
    for (const t of [...SEERAH_MAKKI_TOPICS]) {
      for (const s of t.lecture!.sources) {
        if (s.startsWith("صحيح البخاري") || s.startsWith("صحيح مسلم")) {
          expect(HADITH.items[s], `${t.id}: ${s}`).toBeDefined();
        }
      }
    }
  });
});
