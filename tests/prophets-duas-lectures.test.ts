import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BELIEVERS_DUAS_TOPICS, PROPHETS_DUAS_TOPICS } from "../lib/content/prophets-duas-data";
import { PD_LECTURES } from "../lib/content/prophets-duas-lectures";

// حارس دروس أدعية الأنبياء المفصلة: كل نص بين «» حرفي من آيات الموضوع نفسه أو من الحديث المؤرشف، ولا مصادر مسماة ولا إسناد داخل المتن.
const HADITH: { items: Record<string, { fullText: string }> } = JSON.parse(readFileSync(new URL("../data/source/prophets-duas-hadith.json", import.meta.url), "utf8"));

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآؤئ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const norm = (v: string) =>
  v.split(/\s+/).map(letters).filter(Boolean).map((w) => w.replace(/(?<=.)ا/g, "").replace(/ي+/g, "ي").replace(/و+/g, "و")).join(" ");
const FORBIDDEN = /(ابن كثير|صحيح البخاري|صحيح مسلم|الترمذي|الإمام أحمد|دار الإفتاء|الأزهر|ويكيبيديا|حدثنا|أخبرنا|رواه|أخرجه|[A-Za-z])/;
const ALL = [...PROPHETS_DUAS_TOPICS, ...BELIEVERS_DUAS_TOPICS];

describe("دروس أدعية الأنبياء المفصلة", () => {
  it("كل درس بثلاثة فصول على الأقل، وفي موضوع موجود، ومصادره في الأسفل", () => {
    for (const [id, lecture] of Object.entries(PD_LECTURES)) {
      const topic = ALL.find((t) => t.id === id);
      expect(topic, id).toBeDefined();
      expect(topic!.lecture, id).toBe(lecture);
      expect(lecture.chapters.length, id).toBeGreaterThanOrEqual(3);
      expect(lecture.sources.length, id).toBeGreaterThanOrEqual(1);
      expect(lecture.intro, id).toMatch(/^الخلاصة أولًا/);
      for (const c of lecture.chapters) expect(c.paragraphs.length, id + c.title).toBeGreaterThanOrEqual(2);
    }
  });

  it("لا مصادر مسماة ولا إسناد ولا إنجليزية داخل المتن", () => {
    for (const [id, lecture] of Object.entries(PD_LECTURES)) {
      const body = [lecture.intro ?? "", ...lecture.chapters.flatMap((c) => [c.title, ...c.paragraphs])].join("\n");
      expect(body, id).not.toMatch(FORBIDDEN);
    }
  });

  it("كل نص بين «» حرفي من آيات الموضوع أو الحديث المؤرشف", () => {
    const hadith = norm(Object.values(HADITH.items).map((h) => h.fullText).join("\n"));
    for (const [id, lecture] of Object.entries(PD_LECTURES)) {
      const topic = ALL.find((t) => t.id === id)!;
      const verses = norm(topic.items.map((i) => i.text).join(" "));
      const body = [lecture.intro ?? "", ...lecture.chapters.flatMap((c) => c.paragraphs)].join("\n");
      const quotes = [...body.matchAll(/«([^»]+)»/g)].map((m) => norm(m[1]));
      for (const q of quotes) {
        // يجوز أن يمتد الاقتباس عبر آية ثم أخرى، فنطابقه على نص آيات الموضوع مجتمعة
        const ok = verses.replace(/ /g, "").includes(q.replace(/ /g, "")) || hadith.replace(/ /g, "").includes(q.replace(/ /g, ""));
        expect(ok, id + ": اقتباس غير حرفي: " + q).toBe(true);
      }
    }
  });
});
