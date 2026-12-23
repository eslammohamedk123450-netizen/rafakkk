import { describe, expect, it } from "vitest";
import { planPrayerAlerts } from "../lib/notifications/plan";

const IDS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
const mk = (iso: string) => ({ fajr: new Date(iso), dhuhr: new Date(iso), asr: new Date(iso), maghrib: new Date(iso), isha: new Date(iso) });
const prefs = Object.fromEntries(IDS.map((id) => [id, { enabled: true, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false }])) as never;
const dhuhr = new Date("2026-12-03T10:03:00Z");
const day = { dateKey: "2026-12-03", times: { ...mk("2026-12-03T03:00:00Z"), dhuhr } as never };

describe("prayer alert plan", () => {
  const plan = planPrayerAlerts([day], prefs, { beforeMinutes: 15, adhanMode: "adhan", adhanSound: "adhan_1" }, {}, 0);
  const of = (id: string, phase: string) => plan.find((a) => a.prayerId === id && a.phase === phase)!;

  it("schedules the before alert exactly 15 minutes before, to the millisecond", () => {
    expect(of("dhuhr", "before").at.getTime()).toBe(dhuhr.getTime() - 15 * 60_000);
    expect(of("dhuhr", "before").at.toISOString()).toBe("2026-12-03T09:48:00.000Z");
  });
  it("schedules the adhan at the prayer time with the adhan sound and channel", () => {
    const a = of("dhuhr", "time");
    expect(a.at.getTime()).toBe(dhuhr.getTime() - 12_000);
    expect(a.sound).toBe("adhan_1.mp3");
    expect(a.channelId).toBe("suly-adhan-alarm-1");
  });
  it("uses the exact title for every prayer and no countdown number in the text", () => {
    const labels: Record<string, string> = { fajr: "الفجر", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء" };
    for (const id of IDS) {
      const b = of(id, "before");
      expect(b.title).toBe(`اقتربت صلاة ${labels[id]}`);
      expect(b.body).not.toMatch(/[0-9٠-٩]/);
    }
  });
  it("skips past alerts, disabled prayers and an off before-alert", () => {
    const late = planPrayerAlerts([day], prefs, { beforeMinutes: 15 }, {}, dhuhr.getTime() - 10 * 60_000);
    expect(late.some((a) => a.prayerId === "dhuhr" && a.phase === "before")).toBe(false);
    expect(late.some((a) => a.prayerId === "dhuhr" && a.phase === "time")).toBe(true);
    expect(planPrayerAlerts([day], prefs, { beforeMinutes: 0 }, {}, 0).some((a) => a.phase === "before")).toBe(false);
    const off = { ...(prefs as object), dhuhr: { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false } } as never;
    expect(planPrayerAlerts([day], off, { beforeMinutes: 15 }, {}, 0).some((a) => a.prayerId === "dhuhr")).toBe(false);
  });
});

describe("قناة الأذان العالي", () => {
  it("الأذان العالي هو الافتراضي ويستخدم قناة المنبّه، وإيقافه يعيد القناة العادية", async () => {
    const { adhanChannelFor, ADHAN_LOUD_CHANNEL_IDS, ADHAN_CHANNEL_IDS } = await import("../lib/notifications/plan");
    for (const id of ["adhan_1", "adhan_2", "adhan_3"] as const) {
      expect(adhanChannelFor(id, undefined)).toBe(ADHAN_LOUD_CHANNEL_IDS[id]);
      expect(adhanChannelFor(id, true)).toBe(ADHAN_LOUD_CHANNEL_IDS[id]);
      expect(adhanChannelFor(id, false)).toBe(ADHAN_CHANNEL_IDS[id]);
    }
  });
  it("قناة المنبّه تستخدم مجرى المنبّه وأعلى أهمية", async () => {
    const { readFileSync } = await import("node:fs");
    const src = readFileSync(new URL("../lib/notifications/index.ts", import.meta.url), "utf8");
    expect(src).toContain("AndroidAudioUsage.ALARM");
    expect(src).toContain("AndroidImportance.MAX");
  });
});
