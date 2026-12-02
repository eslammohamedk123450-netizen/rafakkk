import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";

vi.mock("@expo/vector-icons", () => ({ MaterialCommunityIcons: { glyphMap: {} } }));

const glyphMap = JSON.parse(
  readFileSync("node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/MaterialCommunityIcons.json", "utf8"),
) as Record<string, number>;

describe("resolveIconName", async () => {
  const { resolveIconName, ICON_ALIASES, DEFAULT_ICON } = await import("../lib/safe-icon");
  it("keeps a valid name", () => {
    expect(resolveIconName("mosque", glyphMap)).toBe("mosque");
  });
  it("maps a known wrong name to a real one", () => {
    expect(resolveIconName("kaaba", glyphMap)).toBe("mosque");
  });
  it("falls back for unknown or empty names", () => {
    expect(resolveIconName("no-such-icon", glyphMap)).toBe(DEFAULT_ICON);
    expect(resolveIconName(undefined, glyphMap)).toBe(DEFAULT_ICON);
  });
  it("every alias and the default exist in the real glyph map", () => {
    expect(DEFAULT_ICON in glyphMap).toBe(true);
    for (const [from, to] of Object.entries(ICON_ALIASES)) {
      expect(from in glyphMap, `${from} should be invalid`).toBe(false);
      expect(to in glyphMap, `${to} should be valid`).toBe(true);
    }
  });
});

describe("content icons", async () => {
  const { resolveIconName } = await import("../lib/safe-icon");
  const { readdirSync } = await import("node:fs");
  it("every icon literal in lib/content resolves to a real icon via the helper", () => {
    let checked = 0;
    for (const f of readdirSync("lib/content").filter((n) => n.endsWith(".ts"))) {
      const src = readFileSync(`lib/content/${f}`, "utf8");
      for (const m of src.matchAll(/\bicon:\s*"([a-z0-9-]+)"/g)) {
        const resolved = resolveIconName(m[1], glyphMap, "__none__");
        expect(resolved in glyphMap, `${f}: ${m[1]}`).toBe(true);
        checked += 1;
      }
    }
    expect(checked).toBeGreaterThan(50);
  });
});
