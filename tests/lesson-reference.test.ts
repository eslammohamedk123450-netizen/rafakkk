import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

// حارس مرجع الدرس: الشاشة تعرض مرجع الدرس كما هو، بلا سابقة ثابتة،
// وكل درس مقتطف من تفسير يذكر اسم التفسير في مرجعه بنفسه.
const contentDir = new URL("../lib/content/", import.meta.url);
const LESSON_REFERENCE = /lesson:\s*\{\s*text:\s*"(?:[^"\\]|\\.)*",\s*reference:\s*"([^"]+)"/gs;

function allLessonReferences(): { file: string; reference: string }[] {
  const out: { file: string; reference: string }[] = [];
  for (const name of readdirSync(contentDir).filter((n) => n.endsWith(".ts"))) {
    const text = readFileSync(new URL(name, contentDir), "utf8");
    for (const match of text.matchAll(LESSON_REFERENCE)) out.push({ file: name, reference: match[1] });
  }
  return out;
}

describe("مرجع الدرس تحت الشرح", () => {
  it("الشاشة تعرض المرجع كما هو بلا سابقة «تفسير ابن كثير» أو أي سابقة ثابتة", () => {
    const screen = readFileSync(new URL("../components/section-browser.tsx", import.meta.url), "utf8");
    expect(screen).not.toContain("تفسير ابن كثير · ");
    expect(screen).toContain("activeTopic.lesson.reference");
  });

  it("كل مرجع درس يذكر مصدره بنفسه ولا يبدأ بسورة مجردة عن اسم التفسير", () => {
    const refs = allLessonReferences();
    expect(refs.length).toBeGreaterThan(100);
    const bare = refs.filter((r) => r.reference.startsWith("سورة"));
    expect(bare.map((r) => `${r.file}: ${r.reference}`)).toEqual([]);
  });

  it("دروس التفسير المقتطفة تسمّي تفسير ابن كثير في مرجعها، ودروس القرآن المجردة تسمّي القرآن الكريم في مرجعها", () => {
    const withSurah = allLessonReferences().filter((r) => r.reference.includes("سورة"));
    expect(withSurah.length).toBeGreaterThan(0);
    for (const r of withSurah)
      expect(
        /^(تفسير ابن كثير، سورة|القرآن الكريم، سورة)/.test(r.reference),
        `${r.file}: ${r.reference}`
      ).toBe(true);
  });

  it("قصص الأطفال القرآنية تذكر القرآن الكريم في مرجعها صراحة", () => {
    const quran = allLessonReferences().filter((r) => r.reference.startsWith("القرآن الكريم، سورة"));
    expect(quran.length).toBeGreaterThan(0);
    for (const r of quran) expect(r.file, r.reference).toBe("kids-stories-data.ts");
  });
});
