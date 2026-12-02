import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("tabs back behavior", () => {
  it("returns to the previously visited tab (history), not always Home", () => {
    const src = readFileSync("app/(tabs)/_layout.tsx", "utf8");
    expect(src).toContain('backBehavior="history"');
  });
});
