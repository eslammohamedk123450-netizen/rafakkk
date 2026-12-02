import { describe, expect, it } from "vitest";
import { PRAYER_GUIDE_SECTIONS } from "../lib/content/prayer-guide";
import { buildSearchEntries, searchAll } from "../lib/search";

describe("البحث في شرح الصلاة", () => {
  it("كل خطوة في دليل الصلاة تُفهرس وتُوجَّه إلى /prayer-guide بمعاملاتها", () => {
    const entries = buildSearchEntries().filter((e) => e.route === "/prayer-guide");
    const expected = PRAYER_GUIDE_SECTIONS.reduce((n, s) => n + s.items.length, 0);
    expect(entries.length).toBe(expected);
    for (const section of PRAYER_GUIDE_SECTIONS) {
      section.items.forEach((item, index) => {
        const id = "topic:prayer-guide:" + section.id + ":" + (index + 1);
        const hit = searchAll(item.title, 300).find((e) => e.id === id);
        expect(hit, `${section.id} / ${item.title}`).toBeTruthy();
        expect(hit!.route).toBe("/prayer-guide");
        expect(hit!.params).toEqual({ section: section.id, topic: String(index + 1) });
      });
    }
  });
});
