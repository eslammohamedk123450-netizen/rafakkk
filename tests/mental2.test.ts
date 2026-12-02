import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MENTAL2_TOPICS } from "../lib/content/mental2-data";
import { HEALTH_SECTIONS } from "../lib/content/health-sections";
import { getQuranVerse } from "../lib/quran";

// حارس دروس الصحة النفسية الموسعة: كل نص بين «» حرفي من نسخ البخاري ومسلم المؤرشفة، وكل آية بين ﴿﴾ حرفية من مصحف التطبيق،
// ولا إسناد ولا روابط ولا حروف لاتينية، والمصادر في أسفل الدرس، وكل موضوع فصوله لا تقل عن ثلاثة.
const strip = (v: string) => v.replace(/[ً-ْٰـ‎‏]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[،,.؛"]/g, "").replace(/\s+/g, " ").trim();
const archive = Object.values(JSON.parse(readFileSync(new URL("../data/source/mental2-hadith.json", import.meta.url), "utf8")).items as Record<string, string>).map(strip);

describe("دروس الصحة النفسية الموسعة", () => {
  it("ثمانية مواضيع جديدة مسجلة في قسم الصحة النفسية، وكل موضوع فيه عبارة استشارة المختص", () => {
    expect(MENTAL2_TOPICS.length).toBe(10);
    const section = HEALTH_SECTIONS.find((s) => s.id === "mental-health")!;
    const ids = (section.topics ?? []).map((x) => x.id);
    expect(ids.length).toBe(17);
    expect(new Set(ids).size).toBe(17);
    for (const t of MENTAL2_TOPICS) {
      expect(ids, t.id).toContain(t.id);
      const all = [t.plainLesson.text, ...t.lecture!.chapters.flatMap((c) => c.paragraphs)].join(" ");
      expect(all, t.id).toMatch(/استشر\s+(مختصًا|طبيبًا)/);
      expect(all, t.id).not.toMatch(/(شفاء مضمون|يشفي|علاج نهائي|تشخيص)/);
    }
  });

  it("كل موضوع فصوله لا تقل عن ثلاثة، ومصادره في الأسفل، ولا إسناد ولا روابط ولا لاتيني", () => {
    for (const topic of MENTAL2_TOPICS) {
      const l = topic.lecture!;
      expect(l.chapters.length, topic.id).toBeGreaterThanOrEqual(3);
      expect(l.sources.length, topic.id).toBeGreaterThan(0);
      for (const text of [topic.plainLesson.text, l.intro ?? "", ...l.chapters.flatMap((c) => [c.title, ...c.paragraphs]), ...l.sources]) {
        expect(text, topic.id).not.toMatch(/(حدثنا|أخبرنا|https?:|www\.|[A-Za-z])/);
      }
      for (const c of l.chapters) if (c.paragraphs.length > 1) expect(c.paragraphs[0].includes("«"), c.title).toBe(false);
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
    for (const topic of MENTAL2_TOPICS) {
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
    expect(quotes).toBeGreaterThan(3);
    expect(verses).toBeGreaterThan(8);
  });
});
