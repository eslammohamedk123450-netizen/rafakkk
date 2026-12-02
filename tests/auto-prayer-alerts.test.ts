import { describe, expect, it } from "vitest";
import { applyAutomaticPrayerAlerts, AUTO_BEFORE_MINUTES } from "../lib/notifications/enable-all";

const IDS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
const off = { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false };
function store(over: Record<string, unknown> = {}, version = 0, prayers: Record<string, typeof off> = {}) {
  return {
    notificationPrefsVersion: version,
    notificationPrefs: {
      enabled: false,
      prayers: Object.fromEntries(IDS.map((id) => [id, prayers[id] ?? { ...off }])),
      ...over,
    },
  } as never as Parameters<typeof applyAutomaticPrayerAlerts>[0];
}

describe("automatic prayer alerts by default", () => {
  it("enables all five prayers with adhan and 15 minutes before for untouched users", () => {
    const next = applyAutomaticPrayerAlerts(store());
    expect(next.notificationPrefs.enabled).toBe(true);
    expect(next.notificationPrefs.beforeMinutes).toBe(AUTO_BEFORE_MINUTES);
    expect(AUTO_BEFORE_MINUTES).toBe(15);
    expect(next.notificationPrefs.adhanMode).toBe("adhan");
    for (const id of IDS) {
      expect(next.notificationPrefs.prayers[id].enabled).toBe(true);
      expect(next.notificationPrefs.prayers[id].atTime).toBe(true);
    }
    expect(next.notificationPrefsVersion).toBe(2);
  });
  it("keeps an explicit choice (version 2, everything off)", () => {
    const s = store({}, 2);
    expect(applyAutomaticPrayerAlerts(s)).toBe(s);
  });
  it("keeps users who already turned something on", () => {
    const s = store({}, 0, { fajr: { ...off, enabled: true } });
    expect(applyAutomaticPrayerAlerts(s)).toBe(s);
    const g = store({ enabled: true }, 1);
    expect(applyAutomaticPrayerAlerts(g)).toBe(g);
  });
  it("is idempotent", () => {
    const once = applyAutomaticPrayerAlerts(store());
    expect(applyAutomaticPrayerAlerts(once)).toBe(once);
  });
});
