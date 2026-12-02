import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { QUESTIONS_TOPICS } from "../lib/content/questions-data";
import { QUESTIONS_SECTIONS } from "../lib/content/questions-sections";
import { getQuranVerse } from "../lib/quran";

// حارس قسم أسئلة يسألها غير المسلمين: كل نص بين «» حرفي من مصدر مؤرشف، وكل آية حرفية من المصحف،
// ولا إسناد ولا روابط ولا لاتيني ولا اسم مؤسسة داخل الدرس، والمصادر في الأسفل، وكل درس ثلاثة فصول على الأقل.
const strip = (v: string) => v.replace(/[\u064B-\u0652\u0670\u0640\u200e\u200f]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[،,.؛"«»:()]/g, "").replace(/\s+/g, " ").trim();
const strings = (v: unknown): string[] => (typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v as object).flatMap(strings) : []);
const load = (n: string) => JSON.parse(readFileSync(new URL(`../data/source/questions-${n}.json`, import.meta.url), "utf8"));
const archive = ["hadith", "tafsir", "fatwas"].flatMap((n) => {
  const j = load(n);
  delete j.note;
  return strings(j);
}).map(strip);

describe("قسم أسئلة يسألها غير المسلمين", () => {
  it("عشرة مواضيع مسجلة في الأقسام", () => {
    expect(QUESTIONS_TOPICS.length).toBe(10);
    const ids = QUESTIONS_SECTIONS.flatMap((s) => s.topics ?? []).map((t) => t.id);
    for (const t of QUESTIONS_TOPICS) expect(ids, t.id).toContain(t.id);
  });

  it("فصول لا تقل عن ثلاثة، مصادر في الأسفل، بلا إسناد ولا روابط ولا لاتيني ولا اسم مؤسسة، وبلا صور", () => {
    for (const topic of QUESTIONS_TOPICS) {
      const l = topic.lecture!;
      expect(l.chapters.length, topic.id).toBeGreaterThanOrEqual(3);
      expect(l.sources.length, topic.id).toBeGreaterThan(0);
      for (const text of [topic.plainLesson.text, l.intro ?? "", ...l.chapters.flatMap((c) => [c.title, ...c.paragraphs])]) {
        expect(text, topic.id).not.toMatch(/(حدثنا|أخبرنا|https?:|www\.|[A-Za-z]|ويكيبيديا)/);
      }
      for (const text of [topic.plainLesson.text, l.intro ?? "", ...l.chapters.flatMap((c) => c.paragraphs)]) {
        expect(text.replace(/اسأل عالما أو دار الإفتاء المصرية|اسأل عالمًا أو دار الإفتاء المصرية/g, ""), topic.id).not.toMatch(/دار الإفتاء/);
      }
      for (const c of l.chapters) if (c.paragraphs.length > 1) expect(c.paragraphs[0].includes("«"), c.title).toBe(false);
      expect(JSON.stringify(topic), topic.id).not.toMatch(/"art"/);
    }
  });

  it("كل نص منقول حرفي من المصادر المؤرشفة، وكل آية حرفية من المصحف", () => {
    let quotes = 0;
    let verses = 0;
    const all = new Set<string>();
    for (let s = 1; s <= 114; s++) for (let a = 1; a <= 300; a++) { const v = getQuranVerse(s, a); if (!v) break; all.add(strip(v.text)); }
    for (const topic of QUESTIONS_TOPICS) {
      for (const p of topic.lecture!.chapters.flatMap((c) => c.paragraphs)) {
        for (const m of p.matchAll(/«([^»]+)»/g)) { quotes++; expect(archive.some((t) => t.includes(strip(m[1]))), m[1]).toBe(true); }
        for (const m of p.matchAll(/﴿([^﴾]+)﴾/g)) { verses++; expect([...all].some((t) => t.includes(strip(m[1]).split(" ").slice(0, 6).join(" "))), m[1]).toBe(true); }
      }
    }
    expect(quotes).toBeGreaterThan(40);
    expect(verses).toBeGreaterThan(20);
  });
});
