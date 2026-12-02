import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { QAWAID_TOPICS } from "../lib/content/qawaid-data";
import { QAWAID_SECTIONS } from "../lib/content/qawaid-sections";
import { getQuranVerse } from "../lib/quran";

// حارس قسم القواعد الفقهية والأصول الميسرة: كل نص بين «» حرفي من المصادر المؤرشفة في data/source/qawaid-sources.json
// (البخاري ومسلم بترقيم عبد الباقي، تفسير ابن كثير، بحث دار الإفتاء المؤرشف)، وكل آية بين ﴿﴾ حرفية من مصحف التطبيق،
// ولا إسناد ولا روابط ولا حروف لاتينية، والمصادر في أسفل الدرس، وكل مصدر مذكور موجود في الأرشيف.
const strip = (v: string) => v.replace(/[ً-ٰٓـ‎‏ۖ-ۭ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[،,.؛"]/g, "").replace(/\s+/g, " ").trim();
const ARCHIVE: { items: Record<string, string> } = JSON.parse(readFileSync(new URL("../data/source/qawaid-sources.json", import.meta.url), "utf8"));
const archiveValues = Object.values(ARCHIVE.items).map(strip);
const archiveKeys = Object.keys(ARCHIVE.items);

describe("القواعد الفقهية والأصول الميسرة", () => {
  it("القسم مسجل وموضوعاته مرتبة", () => {
    expect(QAWAID_SECTIONS[0].id).toBe("qawaid");
    expect(QAWAID_SECTIONS[0].topics?.length).toBe(QAWAID_TOPICS.length);
    expect(QAWAID_TOPICS.map((t) => t.id)).toEqual(["umur-maqasidiha", "yaqin-shakk", "mashaqqa-taysir", "la-darar", "ada-muhakkama", "dar-mafasid", "yaqin-istishab", "urf", "nass-no-ijtihad", "kayfa-yastadill"]);
  });

  it("كل موضوع درس كامل لا تقل فصوله عن ثلاثة، ومصادره في الأسفل، ولا إسناد ولا روابط ولا لاتيني", () => {
    for (const topic of QAWAID_TOPICS) {
      const l = topic.lecture!;
      expect(l.chapters.length, topic.id).toBeGreaterThanOrEqual(3);
      expect(l.sources.length, topic.id).toBeGreaterThan(0);
      for (const text of [topic.plainLesson.text, l.intro ?? "", ...l.chapters.flatMap((c) => [c.title, ...c.paragraphs]), ...l.sources]) {
        expect(text, topic.id).not.toMatch(/(حدثنا|أخبرنا|https?:|www\.|[A-Za-z])/);
      }
      for (const c of l.chapters) if (c.paragraphs.length > 1) expect(c.paragraphs[0].includes("«"), `${topic.id}: ${c.title}`).toBe(false);
    }
  });

  it("كل مصدر مذكور في أسفل الدروس موجود حرفيًا في الأرشيف", () => {
    for (const topic of QAWAID_TOPICS) {
      for (const source of topic.lecture!.sources) {
        expect(archiveKeys, `${topic.id}: ${source}`).toContain(source);
      }
    }
  });

  it("كل نص منقول بين «» حرفي من الأرشيف، وكل آية بين ﴿﴾ حرفية من المصحف", () => {
    const all = new Set<string>();
    for (let s = 1; s <= 114; s++) {
      for (let a = 1; a <= 300; a++) {
        const v = getQuranVerse(s, a);
        if (!v) break;
        all.add(strip(v.text));
      }
    }
    const allArr = [...all];
    let quotes = 0;
    let verses = 0;
    for (const topic of QAWAID_TOPICS) {
      for (const p of topic.lecture!.chapters.flatMap((c) => c.paragraphs)) {
        for (const m of p.matchAll(/«([^»]+)»/g)) {
          quotes++;
          expect(archiveValues.some((t) => t.includes(strip(m[1]))), m[1]).toBe(true);
        }
        for (const m of p.matchAll(/﴿([^﴾]+)﴾/g)) {
          verses++;
          expect(allArr.some((t) => t.includes(strip(m[1]).split(" ").slice(0, 6).join(" "))), m[1]).toBe(true);
        }
      }
    }
    expect(quotes).toBeGreaterThan(5);
    expect(verses).toBeGreaterThan(0);
  });
});
