import { describe, expect, it } from "vitest";
import { buildNextPrayerWidgetData, remainingLabel } from "../lib/widget/next-prayer";

const cairo = { name: "القاهرة", latitude: 30.0444, longitude: 31.2357, timeZone: "Africa/Cairo" };
const settings = { location: cairo, calculationMethod: "Egyptian", asrSchool: "shafi" as const };

describe("next prayer widget data", () => {
  it("asks for a location when none is saved", () => {
    expect(buildNextPrayerWidgetData({ ...settings, location: null }, new Date(), "ar").kind).toBe("needsLocation");
  });
  it("picks a prayer after now and shows remaining time, in both languages", () => {
    const now = new Date("2026-12-02T09:00:00Z");
    const ar = buildNextPrayerWidgetData(settings, now, "ar");
    const en = buildNextPrayerWidgetData(settings, now, "en");
    expect(ar.kind).toBe("ready");
    expect(en.kind).toBe("ready");
    if (ar.kind === "ready" && en.kind === "ready") {
      expect(ar.prayerName).toMatch(/^[\u0600-\u06FF]+$/);
      expect(en.prayerName).toMatch(/^(Fajr|Dhuhr|Asr|Maghrib|Isha)$/);
      expect(ar.remaining).toContain("بعد");
      expect(en.remaining.startsWith("in ")).toBe(true);
    }
  });
  it("rolls to tomorrow's Fajr after Isha", () => {
    const late = new Date("2026-12-02T21:30:00Z"); // 23:30 Cairo
    const data = buildNextPrayerWidgetData(settings, late, "en");
    expect(data.kind === "ready" && data.prayerName).toBe("Fajr");
  });
  it("formats remaining time", () => {
    const t0 = new Date("2026-12-02T10:00:00Z");
    expect(remainingLabel(new Date(t0.getTime() + 25 * 60_000), t0, "en")).toBe("in 25 min");
    expect(remainingLabel(new Date(t0.getTime() + 120 * 60_000), t0, "en")).toBe("in 2 h");
    expect(remainingLabel(new Date(t0.getTime() + 135 * 60_000), t0, "en")).toBe("in 2 h 15 min");
  });
});
