import { describe, expect, it } from "vitest";
import { SABR_STORIES_ROUTE, SABR_STORY_GROUPS } from "../lib/content/sabr-stories-data";
import { STORIES_REAL_SECTIONS } from "../lib/content/stories-real-sections";

// حارس قصص الصبر مرتبة بالشعور: كل رابط يشير إلى قصة موجودة في شاشتها الأصلية، ولا نصوص مكررة.
describe("قصص الصبر مرتبة بالشعور", () => {
  it("كل رابط يشير إلى قصة موجودة في قسمها الأصلي", () => {
    for (const group of SABR_STORY_GROUPS) {
      for (const ref of group.stories) {
        const section = STORIES_REAL_SECTIONS.find((s) => s.id === ref.section);
        expect(section, group.id + ":" + ref.topic).toBeTruthy();
        const topic = section!.topics?.find((t) => t.id === ref.topic);
        expect(topic, group.id + ":" + ref.topic).toBeTruthy();
      }
    }
  });

  it("لا قصة مكررة داخل المجموعات، وكل مجموعة فيها قصتان على الأقل", () => {
    const seen = new Set<string>();
    for (const group of SABR_STORY_GROUPS) {
      expect(group.stories.length, group.id).toBeGreaterThanOrEqual(2);
      for (const ref of group.stories) {
        const key = ref.section + ":" + ref.topic;
        expect(seen.has(key), key).toBe(false);
        seen.add(key);
      }
    }
    expect(new Set(SABR_STORY_GROUPS.map((g) => g.id)).size).toBe(SABR_STORY_GROUPS.length);
  });

  it("العربية بلا حروف لاتينية والإنجليزية بلا حروف عربية", () => {
    for (const group of SABR_STORY_GROUPS) {
      expect(group.title.ar + " " + group.hint.ar, group.id).not.toMatch(/[A-Za-z]/);
      expect(group.title.en + " " + group.hint.en, group.id).not.toMatch(/[ء-ي]/);
    }
    expect(SABR_STORIES_ROUTE).toBe("/stories-real");
  });
});
