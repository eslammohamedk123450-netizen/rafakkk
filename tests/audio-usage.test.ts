import { describe, expect, it } from "vitest";
import { addUsage, estimateBytes, formatBytes, sanitizeUsage, totalBytes } from "../lib/audio-usage";

describe("audio usage", () => {
  it("estimates bytes from kbps and seconds", () => {
    expect(estimateBytes(64, 3600)).toBe(28_800_000);
    expect(estimateBytes(0, 10)).toBe(0);
    expect(estimateBytes(64, -5)).toBe(0);
  });
  it("accumulates per month and kind", () => {
    const d = new Date(2026, 11, 2);
    let s = addUsage({}, "radio", 60, 64, d);
    s = addUsage(s, "radio", 60, 64, d);
    s = addUsage(s, "reciter", 8, 128, d);
    expect(s["2026-12"].radio).toBe(960_000);
    expect(totalBytes(s["2026-12"])).toBe(960_000 + 128_000);
  });
  it("sanitizes and formats", () => {
    expect(sanitizeUsage({ bad: {}, "2026-12": { radio: "x", reciter: 5 } })).toEqual({ "2026-12": { radio: 0, reciter: 5, quran: 0 } });
    expect(formatBytes(5 * 1024 * 1024)).toEqual({ value: 5, unit: "MB" });
    expect(formatBytes(2048)).toEqual({ value: 2, unit: "KB" });
  });
});
