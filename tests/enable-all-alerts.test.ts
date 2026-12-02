import { describe, expect, it } from "vitest";
import { enableAllPrayerAlerts, enabledPrayerCount, prayerAlertsNeverConfigured } from "../lib/notifications/enable-all";

const prayer = { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false };
const defaultStore = {
  notificationPrefsVersion: 0,
  notificationPrefs: { enabled: false, prayers: { fajr: prayer, dhuhr: prayer, asr: prayer, maghrib: prayer, isha: prayer } },
} as any;

describe("تشغيل أذان الصلوات الخمس", () => {
  it("الافتراضي مطفأ بالكامل", () => {
    expect(prayerAlertsNeverConfigured(defaultStore.notificationPrefs)).toBe(true);
    expect(enabledPrayerCount(defaultStore.notificationPrefs)).toBe(0);
  });
  it("التشغيل يفعّل الخمس والتنبيه العام بأذان وصوت افتراضي", () => {
    const next = enableAllPrayerAlerts(defaultStore);
    expect(next.notificationPrefs.enabled).toBe(true);
    expect(enabledPrayerCount(next.notificationPrefs)).toBe(5);
    expect(next.notificationPrefs.adhanMode).toBe("adhan");
    expect(next.notificationPrefs.adhanSound).toBe("adhan_1");
    expect(Object.values(next.notificationPrefs.prayers).every((p) => p.atTime)).toBe(true);
    expect(prayerAlertsNeverConfigured(next.notificationPrefs)).toBe(false);
  });
  it("يحافظ على اختيار صامت أو صوت سابق", () => {
    const base = { ...defaultStore, notificationPrefs: { ...defaultStore.notificationPrefs, adhanMode: "silent" as const, adhanSound: "adhan_3" as const } };
    const next = enableAllPrayerAlerts(base);
    expect(next.notificationPrefs.adhanMode).toBe("silent");
    expect(next.notificationPrefs.adhanSound).toBe("adhan_3");
  });
});
