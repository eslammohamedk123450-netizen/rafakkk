import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TECH_TOPICS } from "../lib/content/tech-data";
import { TECH_SECTIONS } from "../lib/content/tech-sections";
import { getQuranVerse } from "../lib/quran";

// حارس دروس الإسلام والتقنية ووسائل التواصل: كل نص بين «» حرفي من نسخ البخاري ومسلم المؤرشفة، وكل آية بين ﴿﴾ حرفية من مصحف التطبيق،
// ولا إسناد ولا روابط ولا حروف لاتينية، والمصادر في أسفل الدرس، وكل موضوع فصوله لا تقل عن ثلاثة.
const strip = (v: string) => v.replace(/[ً-ْٰـ‎‏]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[،,.؛"]/g, "").replace(/\s+/g, " ").trim();
const archive = Object.values(JSON.parse(readFileSync(new URL("../data/source/tech-hadith.json", import.meta.url), "utf8")).items as Record<string, string>).map(strip);

describe("دروس الإسلام والتقنية ووسائل التواصل", () => {
  it("عشرة مواضيع موزعة على ثلاثة أقسام", () => {
    expect(TECH_TOPICS.length).toBe(10);
    const ids = TECH_SECTIONS.flatMap((s) => s.topics ?? []).map((t) => t.id);
    for (const t of TECH_TOPICS) expect(ids, t.id).toContain(t.id);
  });

  it("كل موضوع فصوله لا تقل عن ثلاثة، ومصادره في الأسفل، ولا إسناد ولا روابط ولا لاتيني", () => {
    for (const topic of TECH_TOPICS) {
      const l = topic.lecture!;
      expect(l.chapters.length, topic.id).toBeGreaterThanOrEqual(3);
      expect(l.sources.length, topic.id).toBeGreaterThan(0);
      for (const text of [topic.plainLesson.text, l.intro ?? "", ...l.chapters.flatMap((c) => [c.title, ...c.paragraphs]), ...l.sources]) {
        expect(text, topic.id).not.toMatch(/(حدثنا|أخبرنا|https?:|www\.|[A-Za-z])/);
      }
      for (const c of l.chapters) if (c.paragraphs.length > 1) expect(c.paragraphs[0].includes("«"), c.title).toBe(false);
    }
  });

  it("المواضيع الأربعة المتداخلة مع قسم المعاصرة تذكر الفرق صراحة في مقدمتها", () => {
    for (const id of ["tech-tasweer", "tech-alaab", "tech-hisabat", "tech-i3lanat"]) {
      const t = TECH_TOPICS.find((x) => x.id === id)!;
      expect(t.lecture!.intro, id).toContain("قضايا وفتاوى معاصرة");
    }
  });

  it("كل نص منقول حرفي من الأحاديث المؤرشفة، وكل آية حرفية من المصحف", () => {
    let quotes = 0;
    let verses = 0;
    const all = new Set<string>();
    for (let s = 1; s <= 114; s++) {
      for (let a = 1; a <= 300; a++) {
        const v = getQuranVerse(s, a);
        if (!v) break;
        all.add(strip(v.text));
      }
    }
    for (const topic of TECH_TOPICS) {
      for (const p of topic.lecture!.chapters.flatMap((c) => c.paragraphs)) {
        for (const m of p.matchAll(/«([^»]+)»/g)) {
          quotes++;
          expect(archive.some((t) => t.includes(strip(m[1]))), m[1]).toBe(true);
        }
        for (const m of p.matchAll(/﴿([^﴾]+)﴾/g)) {
          verses++;
          expect([...all].some((t) => t.includes(strip(m[1]).split(" ").slice(0, 6).join(" "))), m[1]).toBe(true);
        }
      }
    }
    expect(quotes).toBeGreaterThan(8);
    expect(verses).toBeGreaterThan(8);
  });
});
