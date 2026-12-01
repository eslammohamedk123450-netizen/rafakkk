import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const readScreen = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("content source presentation", () => {
  it("keeps external source URLs out of reader-facing content screens", () => {
    const screens = [
      "../app/(tabs)/adhkar.tsx",
      "../app/(tabs)/favorites.tsx",
      "../app/prayer-guide.tsx",
      "../app/quran-reader.tsx",
      "../app/admin.web.tsx",
    ].map(readScreen);

    for (const screen of screens) {
      expect(screen).not.toMatch(/Linking\.openURL|فتح المصدر|المصدر Tanzil|quran\.com|sunnah\.com|dar-alifta|shamela/i);
    }
  });

  it("shows the short textual reference in adhkar and favorites without showing the source name", () => {
    for (const path of ["../app/(tabs)/adhkar.tsx", "../app/(tabs)/favorites.tsx"]) {
      const screen = readScreen(path);
      expect(screen).toContain("{entry.sourceReference}");
      expect(screen).not.toContain("{entry.sourceName}");
    }
  });

  it("keeps source metadata in the content seed", () => {
    const seed = readFileSync(new URL("../lib/content/seed.ts", import.meta.url), "utf8");
    expect(seed).toContain("sourceName:");
    expect(seed).toContain("sourceReference:");
    expect(seed).toContain("sourceUrl:");
  });
});
