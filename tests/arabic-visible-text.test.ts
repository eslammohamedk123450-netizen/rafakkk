import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUILTIN_CONTENT } from "../lib/content/seed";
import { PRAYER_GUIDE_SECTIONS, PRAYER_GUIDE_SOURCES } from "../lib/content/prayer-guide";
import { STORIES } from "../lib/content/stories-data";
import { FAMILY_SECTIONS } from "../lib/content/family-data";

const hasLatin = /[A-Za-z]/;
const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

// Remove JSX expression containers before scanning text nodes. This prevents
// comparison operators and identifiers inside expressions from being treated as UI copy.
function withoutJsxExpressions(source: string): string {
  let output = "";
  let depth = 0;
  let quote: "'" | '"' | "`" | null = null;
  let escaped = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (depth > 0) {
      if (quote) {
        if (escaped) escaped = false;
        else if (char === "\\") escaped = true;
        else if (char === quote) quote = null;
        continue;
      }
      if (char === "'" || char === '"' || char === "`") { quote = char; continue; }
      if (char === "{") depth++;
      else if (char === "}") depth--;
      continue;
    }
    if (char === "{") { depth = 1; continue; }
    output += char;
  }
  return output;
}

describe("Arabic-only user-facing text", () => {
  it("keeps built-in source names and references fully Arabic", () => {
    for (const entry of BUILTIN_CONTENT) {
      expect(entry.sourceName, entry.id).not.toMatch(hasLatin);
      expect(entry.sourceReference, entry.id).not.toMatch(hasLatin);
    }
  });

  it("keeps prayer guide headings, content, and source labels fully Arabic", () => {
    for (const section of PRAYER_GUIDE_SECTIONS) {
      expect(section.title).not.toMatch(hasLatin);
      if (section.intro) expect(section.intro).not.toMatch(hasLatin);
      if (section.source) expect(section.source.label).not.toMatch(hasLatin);
      for (const item of section.items) {
        expect(item.title).not.toMatch(hasLatin);
        expect(item.body).not.toMatch(hasLatin);
        if (item.source) expect(item.source.label).not.toMatch(hasLatin);
      }
    }
    for (const source of PRAYER_GUIDE_SOURCES) expect(source.label).not.toMatch(hasLatin);
  });

  it("keeps every displayed Quran story field and page fully Arabic", () => {
    expect(STORIES).toHaveLength(160);
    expect(STORIES).toHaveLength(153);
    expect(STORIES).toHaveLength(149);
    expect(STORIES).toHaveLength(157);
    for (const story of STORIES) {
      for (const value of [
        story.title,
        story.reference,
        ...(story.lessons ?? []).flatMap((storyLesson) => [storyLesson.text, storyLesson.application]),
      ]) {
        expect(value).not.toMatch(hasLatin);
      }
      for (const page of story.pages) {
        expect(page.text).not.toMatch(hasLatin);
        if (page.title) expect(page.title).not.toMatch(hasLatin);
        if (page.ayah) {
          expect(page.ayah.text).not.toMatch(hasLatin);
          expect(page.ayah.reference).not.toMatch(hasLatin);
        }
      }
    }
  });

  it("keeps all family section text and Quran evidence fully Arabic", () => {
    for (const section of FAMILY_SECTIONS) {
      expect(section.title).not.toMatch(hasLatin);
      expect(section.description).not.toMatch(hasLatin);
      for (const topic of section.topics ?? []) {
        expect(topic.title).not.toMatch(hasLatin);
        expect(topic.lesson.text).not.toMatch(hasLatin);
        expect(topic.lesson.reference).not.toMatch(hasLatin);
        for (const item of topic.items) {
          expect(item.text).not.toMatch(hasLatin);
          if (item.type === "quran") expect(item.reference).not.toMatch(hasLatin);
        }
      }
    }
  });

  it("keeps static screen labels and visible text free of Latin letters", () => {
    const screens = [
      "../app/(tabs)/index.tsx",
      "../app/(tabs)/explore.tsx",
      "../app/(tabs)/prayer.tsx",
      "../app/(tabs)/quran.tsx",
      "../app/(tabs)/adhkar.tsx",
      "../app/(tabs)/favorites.tsx",
      "../app/(tabs)/achievements.tsx",
      "../app/prayer-guide.tsx",
      "../app/islamic-stories.tsx",
      "../app/family.tsx",
      "../app/hadith.tsx",
      "../app/qibla.tsx",
      "../app/quran-reader.tsx",
      "../app/settings.tsx",
      "../app/audio.tsx",
      "../app/hijri-calendar.tsx",
      "../app/admin.web.tsx",
    ];
    const propPattern = /\b(?:title|subtitle|label|placeholder|accessibilityLabel|sourceLabel|credit)\s*=\s*"([^"]*)"/g;
    const textPattern = />([^<>{}\n]+)</g;
    for (const path of screens) {
      const source = read(path);
      const jsx = withoutJsxExpressions(source);
      const visible = [
        ...[...source.matchAll(propPattern)].map((match) => match[1]),
        ...[...jsx.matchAll(textPattern)].map((match) => match[1].trim()).filter(Boolean),
      ];
      for (const value of visible) expect(value, path).not.toMatch(hasLatin);
    }
  });
});
