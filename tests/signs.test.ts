import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SIGNS_TOPIC } from "../lib/content/signs-data";
import { SIGNS_SECTIONS } from "../lib/content/signs-sections";

// حارس درس علامات الساعة: كل نص بين «» حرفي من نسخة الحديث المؤرشفة، ولا إسناد ولا روابط ولا أحاديث مختلف في درجتها.
const strip = (v: string) => v.replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();

describe("علامات الساعة", () => {
  it("القسم الأول فيه الدرس الأساسي، وبعده قسمان للدروس التفصيلية", () => {
    expect(SIGNS_SECTIONS.length).toBe(3);
    expect(SIGNS_SECTIONS[0].topics?.length).toBe(1);
  });

  it("المصادر في الأسفل للبخاري ومسلم فقط، والنص بلا إسناد ولا روابط", () => {
    const l = SIGNS_TOPIC.lecture!;
    expect(l.chapters.length).toBeGreaterThanOrEqual(10);
    expect(l.sources.join(" ")).toMatch(/صحيح البخاري/);
    expect(l.sources.join(" ")).toMatch(/صحيح مسلم/);
    for (const text of [l.intro ?? "", ...l.chapters.flatMap((c) => c.paragraphs)]) {
      expect(text).not.toMatch(/(حدثنا|أخبرنا|https?:|www\.|[A-Za-z])/);
    }
  });

  it("كل فصل يبدأ بالشرح المبسط قبل النص المنقول", () => {
    for (const c of SIGNS_TOPIC.lecture!.chapters) {
      if (c.paragraphs.length > 1) expect(c.paragraphs[0].includes("«"), c.title).toBe(false);
    }
  });

  it("كل نص منقول حرفي من الكتب المؤرشفة", () => {
    const hadith = Object.values(JSON.parse(readFileSync(new URL("../data/source/signs-hadith.json", import.meta.url), "utf8")).items as Record<string, string>).map((t) => strip(t));
    const quotes: string[] = [];
    for (const c of SIGNS_TOPIC.lecture!.chapters) for (const p of c.paragraphs) for (const m of p.matchAll(/«([^»]+)»/g)) quotes.push(strip(m[1]));
    quotes.push(...[SIGNS_TOPIC.lecture!.intro ?? ""].flatMap((p) => [...p.matchAll(/«([^»]+)»/g)].map((m) => strip(m[1]))));
    expect(quotes.length).toBeGreaterThan(15);
    for (const q of quotes) expect(hadith.some((t) => t.includes(q)), q).toBe(true);
  });
});
