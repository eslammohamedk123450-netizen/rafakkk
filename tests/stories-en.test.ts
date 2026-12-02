import { describe, expect, it } from "vitest";
import { STORIES } from "../lib/content/stories-data";
import { STORIES_EN, HELD_PAGES } from "../lib/content/stories-en";
import { localize } from "../lib/i18n/localize";

describe("stories English overlay", () => {
  it("every overlay id is a real story and counts equal the Arabic", () => {
    const ar = new Map(STORIES.map((s) => [s.id, s]));
    for (const [id, en] of Object.entries(STORIES_EN)) {
      const a = ar.get(id);
      expect(a, id).toBeTruthy();
      if (en.pages) expect(en.pages.length, id + " pages").toBe(a!.pages.length);
      if (en.lessons) expect(en.lessons.length, id + " lessons").toBe(a!.lessons?.length ?? 0);
      en.pages?.forEach((p, i) => {
        if (!(HELD_PAGES[id] ?? []).includes(i) && p?.ayah) expect(!!a!.pages[i].ayah, id + " ayah " + i).toBe(true);
        // An English page may omit a verse box: the Arabic verse then still shows (Qur'an stays Arabic, never mistranslated).
      });
      if (en.title) expect(a!.lessons?.length ?? 0).toBe(en.lessons?.length ?? a!.lessons?.length ?? 0);
    }
  });
  it("English output has no Arabic letters in localized prophets stories", () => {
    const out = localize(STORIES, STORIES_EN, "en");
    for (const id of Object.keys(STORIES_EN)) {
      const s = out.find((x) => x.id === id)!;
      const text = JSON.stringify([s.title, s.reference, s.pages.filter((_, i) => !(HELD_PAGES[id] ?? []).includes(i)).map((p) => [p.title, p.text, /[ء-ي]/.test(p.ayah?.reference ?? "") ? "" : p.ayah?.reference]), s.lessons]);
      // Hadith kept Arabic under the hadith rule appears only inside quote marks: allowed there.
      const stripped = text.replace(/\\"[^"]*[ء-ي][^"]*?\\"/g, "").replace(/«[^»]*»/g, "");
      if (id.startsWith("prophet-muhammad")) {
        // Sira chapters may keep a hadith in Arabic where no source was read (hadith rule): title and reference must be English,
        // and Arabic must stay a small part of the text.
        expect(/[ء-ي]/.test(JSON.stringify([s.title, s.reference])), id + " title/reference").toBe(false);
        const ar = (text.match(/[ء-ي]/g) ?? []).length;
        expect(ar / text.length, id + " arabic share").toBeLessThan(0.08);
      } else {
        expect(/[ء-ي]/.test(stripped), id).toBe(false);
      }
    }
  });
});

describe("stories English hadith rule", () => {
  it("held pages and stories stay Arabic", async () => {
    const { HELD_PAGES, HELD_STORIES } = await import("../lib/content/stories-en");
    const out = localize(STORIES, STORIES_EN, "en");
    for (const id of HELD_STORIES) expect(out.find((s) => s.id === id)).toEqual(STORIES.find((s) => s.id === id));
    for (const [id, pages] of Object.entries(HELD_PAGES)) {
      for (const i of pages) expect(out.find((s) => s.id === id)!.pages[i].text).toBe(STORIES.find((s) => s.id === id)!.pages[i].text);
    }
  });
});
