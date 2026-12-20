import { describe, expect, it } from "vitest";
import { applyPrayerOffsets, calculatePrayerTimes, formatPrayerCountdown, formatPrayerTime, getNextPrayer, MAX_PRAYER_OFFSET_MINUTES, normalizePrayerOffsets } from "../lib/prayer/calculations";
import { planPrayerAlerts } from "../lib/notifications/plan";

describe("local prayer-time calculations", () => {
  const date = new Date(Date.UTC(2026, 9, 22, 12));
  const cairo = { latitude: 30.0444, longitude: 31.2357 };

  it("returns five valid, chronologically ordered prayer times", () => {
    const times = calculatePrayerTimes(cairo.latitude, cairo.longitude, date, "Egyptian", "shafi");
    const ordered = [times.fajr, times.dhuhr, times.asr, times.maghrib, times.isha];
    expect(ordered.every((time) => Number.isFinite(time.getTime()))).toBe(true);
    expect(ordered.every((time, index) => index === 0 || time.getTime() > ordered[index - 1].getTime())).toBe(true);
  });

  it("uses a later afternoon time for the Hanafi madhab", () => {
    const shafi = calculatePrayerTimes(cairo.latitude, cairo.longitude, date, "Egyptian", "shafi");
    const hanafi = calculatePrayerTimes(cairo.latitude, cairo.longitude, date, "Egyptian", "hanafi");
    expect(hanafi.asr.getTime()).toBeGreaterThan(shafi.asr.getTime());
  });

  it("selects the next prayer from absolute instants and formats in the chosen zone", () => {
    const times = calculatePrayerTimes(cairo.latitude, cairo.longitude, date, "Egyptian", "shafi");
    expect(getNextPrayer(times, new Date(times.fajr.getTime() - 60_000))?.id).toBe("fajr");
    expect(getNextPrayer(times, new Date(times.isha.getTime() + 60_000))).toBeNull();
    expect(formatPrayerTime(times.dhuhr, "Africa/Cairo")).toMatch(/[\d٠-٩]/);
  });
  it("formats the remaining prayer time as live hours, minutes, and seconds", () => {
    const now = new Date("2026-12-01T10:00:00.000Z");
    const target = new Date(now.getTime() + (2 * 3600 + 3 * 60 + 4) * 1000);
    expect(formatPrayerCountdown(target, now)).toBe("٠٢:٠٣:٠٤");
    expect(formatPrayerCountdown(target, new Date(now.getTime() + 1000))).toBe("٠٢:٠٣:٠٣");
    expect(formatPrayerCountdown(now, now)).toBe("٠٠:٠٠:٠٠");
  });

});

describe("English mode clock", () => {
  it("uses Latin digits and AM/PM, and restores Arabic afterwards", async () => {
    const { setCurrentLang } = await import("../lib/i18n/core");
    const d = new Date("2026-12-03T09:46:00Z");
    setCurrentLang("en");
    try {
      expect(formatPrayerTime(d, "Africa/Cairo")).toMatch(/^11:46\s?AM$/);
      expect(formatPrayerCountdown(new Date(d.getTime() + 3661000), d)).toBe("01:01:01");
    } finally {
      setCurrentLang("ar");
    }
    expect(formatPrayerTime(d, "Africa/Cairo")).toMatch(/[٠-٩]/);
  });
});

describe("manual minute offsets per prayer", () => {
  const cairo = { latitude: 30.0444, longitude: 31.2357 };
  const date = new Date(Date.UTC(2026, 11, 20, 12));
  const base = calculatePrayerTimes(cairo.latitude, cairo.longitude, date, "Egyptian", "shafi");

  it("leaves every instant untouched when the offsets are zero or missing", () => {
    const zero = calculatePrayerTimes(cairo.latitude, cairo.longitude, date, "Egyptian", "shafi", { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 });
    const missing = calculatePrayerTimes(cairo.latitude, cairo.longitude, date, "Egyptian", "shafi", null);
    for (const id of ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const) {
      expect(zero[id].getTime()).toBe(base[id].getTime());
      expect(missing[id].getTime()).toBe(base[id].getTime());
    }
  });

  it("shifts each prayer by exactly its own minutes, later and earlier", () => {
    const shifted = applyPrayerOffsets(base, { fajr: 3, dhuhr: -2, asr: 1, maghrib: 0, isha: -5 });
    expect(shifted.fajr.getTime()).toBe(base.fajr.getTime() + 3 * 60_000);
    expect(shifted.dhuhr.getTime()).toBe(base.dhuhr.getTime() - 2 * 60_000);
    expect(shifted.asr.getTime()).toBe(base.asr.getTime() + 60_000);
    expect(shifted.maghrib.getTime()).toBe(base.maghrib.getTime());
    expect(shifted.isha.getTime()).toBe(base.isha.getTime() - 5 * 60_000);
  });

  it("clamps out-of-range values and ignores junk", () => {
    const normalized = normalizePrayerOffsets({ fajr: 999, dhuhr: -999, asr: 2.6, maghrib: Number.NaN, isha: undefined } as never);
    expect(normalized.fajr).toBe(MAX_PRAYER_OFFSET_MINUTES);
    expect(normalized.dhuhr).toBe(-MAX_PRAYER_OFFSET_MINUTES);
    expect(normalized.asr).toBe(3);
    expect(normalized.maghrib).toBe(0);
    expect(normalized.isha).toBe(0);
  });

  it("carries the shifted time into the scheduled adhan itself", () => {
    const shifted = calculatePrayerTimes(cairo.latitude, cairo.longitude, date, "Egyptian", "shafi", { maghrib: 3 });
    const prefs = Object.fromEntries((["fajr", "dhuhr", "asr", "maghrib", "isha"] as const).map((id) => [id, { enabled: true, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false }])) as never;
    const plan = planPrayerAlerts([{ dateKey: "2026-12-20", times: shifted }], prefs, { beforeMinutes: 0, adhanMode: "adhan", adhanSound: "adhan_1" }, {}, 0);
    const adhan = plan.find((alert) => alert.prayerId === "maghrib" && alert.phase === "time")!;
    expect(adhan.at.getTime()).toBe(shifted.maghrib.getTime() - 12_000);
    expect(adhan.at.getTime()).toBe(base.maghrib.getTime() + 3 * 60_000 - 12_000);
  });
});
