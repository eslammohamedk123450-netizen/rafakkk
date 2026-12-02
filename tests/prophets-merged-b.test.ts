import { describe, expect, it } from "vitest";
import { PROPHETS_STORIES } from "../lib/content/prophets-stories-data";

const ORDINALS = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس"];
// أنبياء المجموعة ب: قصة واحدة لكل نبي، فصولها داخل صفحاتها
const MERGED_B = ["lut", "ismail", "ishaq", "yaqub", "yusuf", "ayyub"];
const LABEL_RE = /^(الفصل (الأول|الثاني|الثالث|الرابع|الخامس|السادس)): /;

describe("قصص الأنبياء (ب): قصة واحدة لكل نبي بفصول داخلها", () => {
  for (const id of MERGED_B) {
    it(`${id}: مدخل واحد وعنوانه اسم النبي، وفصوله ٤–٦ متسلسلة بأربع صفحات على الأقل`, () => {
      const matches = PROPHETS_STORIES.filter((entry) => entry.id === id);
      expect(matches).toHaveLength(1);
      const story = matches[0];
      expect(story.title).not.toContain("الفصل");
      expect(story.title.endsWith("عليه السلام")).toBe(true);
      const counts: number[] = [];
      let last = "";
      for (const page of story.pages) {
        const m = LABEL_RE.exec(page.title ?? "");
        expect(m, `${id}: ${page.title}`).not.toBeNull();
        if (m![2] !== last) { counts.push(0); last = m![2]; }
        counts[counts.length - 1] += 1;
      }
      counts.forEach((_, i) => expect(story.pages.some((p) => (p.title ?? "").startsWith(`الفصل ${ORDINALS[i]}: `))).toBe(true));
      expect(counts.length).toBeGreaterThanOrEqual(4);
      expect(counts.length).toBeLessThanOrEqual(6);
      for (const c of counts) expect(c).toBeGreaterThanOrEqual(4);
      expect((story.lessons ?? []).length).toBeGreaterThanOrEqual(counts.length * 2);
      const refs = story.pages.flatMap((page) => (page.ayah ? [page.ayah.reference] : []));
      expect(new Set(refs).size).toBe(refs.length);
    });
  }
});
