import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { LECTURE_ART_KINDS } from "../lib/lecture-art-kinds";
import type { FamilyTopic } from "../lib/content/family-parents-data";

// حارس الدروس التاريخية المقسّمة إلى فصول: عربية فقط، بلا روابط ولا أسانيد، والمصدر في أسفل الدرس لا داخل نصه.
async function loadTopics(): Promise<FamilyTopic[]> {
  const topics: FamilyTopic[] = [];
  const files = readdirSync(new URL("../lib/content/", import.meta.url)).filter((f) => f.endsWith(".ts"));
  for (const f of files) {
    const mod = (await import("../lib/content/" + f)) as Record<string, unknown>;
    for (const value of Object.values(mod)) {
      if (!Array.isArray(value)) continue;
      for (const t of value as FamilyTopic[]) {
        if (t && typeof t === "object" && t.lecture) topics.push(t);
      }
    }
  }
  return topics;
}

const glyphs: Record<string, number> = JSON.parse(readFileSync(new URL("../node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/MaterialCommunityIcons.json", import.meta.url), "utf8"));
const INLINE_SOURCE = /(وزارة الأوقاف|دار الإفتاء|الأوقاف المصرية)\s+(تقول|ترى|قالت|تفيد|أفتت)/;
const KHALDUN_FRAME = /(قال ابن خلدون|ابن خلدون\s+(يقول|قال|يرى|رأى|شهد|ذكر|يذكر|يصف|وصف))/;

describe("الدروس المقسّمة إلى فصول", () => {
  it("كل درس له فصول ومصادر وأيقونات صحيحة", async () => {
    const topics = await loadTopics();
    for (const t of topics) {
      const l = t.lecture!;
      expect(l.chapters.length, t.id).toBeGreaterThanOrEqual(3);
      expect(l.sources.length, t.id).toBeGreaterThan(0);
      for (const c of l.chapters) {
        expect(glyphs[c.icon], t.id + ": أيقونة غير موجودة " + c.icon).toBeDefined();
        if (c.art) expect(LECTURE_ART_KINDS as readonly string[], t.id).toContain(c.art);
        expect(c.paragraphs.length, t.id + ": " + c.title).toBeGreaterThan(0);
      }
    }
  });

  it("النص عربي فقط بلا روابط ولا أسانيد ولا نسبة مباشرة داخل المتن", async () => {
    const topics = await loadTopics();
    for (const t of topics) {
      const l = t.lecture!;
      const all = [l.intro ?? "", ...l.chapters.flatMap((c) => [c.title, ...c.paragraphs])];
      for (const text of all) {
        expect(text, t.id).not.toMatch(/[A-Za-z]|https?:|www\./);
        expect(text, t.id).not.toMatch(/(حدثنا|أخبرنا|أنبأنا)/);
        expect(text, t.id + ": مصدر داخل المتن").not.toMatch(INLINE_SOURCE);
        expect(text, t.id + ": الدرس يُروى من زاوية المؤلف").not.toMatch(KHALDUN_FRAME);
      }
      for (const s of l.sources) expect(s, t.id).not.toMatch(/[A-Za-z]|https?:|www\./);
    }
  });
});
