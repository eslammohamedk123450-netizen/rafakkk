import { describe, expect, it } from "vitest";
import { localize } from "../lib/i18n/localize";
import { ARKAN_SECTIONS } from "../lib/content/arkan-sections";
import { NEW_MUSLIM_SECTIONS } from "../lib/content/new-muslim-sections";
import { SEERAH_SECTIONS } from "../lib/content/seerah-sections";
import { EN as ARKAN_EN } from "../lib/content/en/arkan-data";
import { EN as NM_EN } from "../lib/content/en/new-muslim-data";
import { EN as MAKKI_EN } from "../lib/content/en/seerah-data";
import { EN as MADANI_EN } from "../lib/content/en/seerah-madani-data";

const cases = [
  ["arkan", ARKAN_SECTIONS, ARKAN_EN],
  ["new-muslim", NEW_MUSLIM_SECTIONS, NM_EN],
  ["seerah", SEERAH_SECTIONS, { ...MAKKI_EN, ...MADANI_EN }],
] as const;

describe("English content wiring", () => {
  for (const [name, sections, en] of cases) {
    it(`${name}: every English id exists and translated topics are well formed`, () => {
      const topics = sections.flatMap((s) => s.topics ?? []);
      const ids = new Set(topics.map((x) => x.id));
      for (const id of Object.keys(en)) expect(ids.has(id), id).toBe(true);
      const missing = topics.filter((x) => !(x.id in en)).map((x) => x.id);
      if (missing.length) console.warn(`[content-en] ${name}: no English yet for ${missing.join(", ")}`);
      const out = localize(topics, en as never, "en");
      out.forEach((topic, i) => {
        if (!(topic.id in en)) return;
        expect(topic.title, topic.id).not.toBe(topics[i].title);
        expect(topic.title, topic.id).toMatch(/[A-Za-z]/);
        // A chapter-count mismatch makes the whole chapter list fall back to Arabic, so report it (does not fail the suite).
        const enCh = (en as Record<string, { lecture?: { chapters?: unknown[] } }>)[topic.id]?.lecture?.chapters;
        if (topics[i].lecture && enCh && enCh.length !== topics[i].lecture!.chapters.length) console.warn(`[content-en] ${name}/${topic.id}: ${enCh.length} English chapters vs ${topics[i].lecture!.chapters.length} Arabic, shown in Arabic`);
      });
    });
  }
});
