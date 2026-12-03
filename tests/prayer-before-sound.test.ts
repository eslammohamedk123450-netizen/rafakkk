import { existsSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PRAYER_BEFORE_CHANNEL_IDS, PRAYER_BEFORE_SOUND_FILES, planPrayerAlerts } from "../lib/notifications/plan";

const IDS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;
const t = new Date("2026-12-03T10:00:00Z");
const times = Object.fromEntries(IDS.map((i) => [i, t])) as never;
const prefs = Object.fromEntries(IDS.map((id) => [id, { enabled: true, atTime: false, beforeMinutes: 0, followupMinutes: 0, silent: false }])) as never;

describe("صوت «اقتربت صلاة» لكل صلاة", () => {
  const plan = planPrayerAlerts([{ dateKey: "2026-12-03", times }], prefs, { beforeMinutes: 10 }, {}, 0);
  it("كل صلاة لها قناتها وملف صوتها", () => {
    for (const id of IDS) {
      const a = plan.find((x) => x.prayerId === id && x.phase === "before")!;
      expect(a.channelId).toBe(`suly-prayer-before-${id}`);
      expect(a.sound).toBe(`prayer_before_${id}.mp3`);
    }
    expect(new Set(Object.values(PRAYER_BEFORE_CHANNEL_IDS)).size).toBe(5);
  });
  it("الملفات موجودة وصغيرة ومسجلة في إعدادات التطبيق وقنوات أندرويد", () => {
    const cfg = readFileSync("app.config.ts", "utf8");
    const idx = readFileSync("lib/notifications/index.ts", "utf8");
    for (const id of IDS) {
      const f = `assets/sounds/${PRAYER_BEFORE_SOUND_FILES[id]}`;
      expect(existsSync(f)).toBe(true);
      expect(statSync(f).size).toBeLessThan(80_000);
      expect(cfg).toContain(`./${f}`);
    }
    expect(idx).toContain("PRAYER_BEFORE_CHANNEL_IDS[id]");
    expect(idx).toContain("PRAYER_BEFORE_SOUND_FILES[id]");
  });
});
