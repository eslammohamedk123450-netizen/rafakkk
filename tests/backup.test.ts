import { describe, expect, it } from "vitest";
import type { AppStore } from "../lib/app-store";
import { DEFAULT_FASTING_STATE } from "../lib/fasting/plan";
import { DEFAULT_QADA_STATE } from "../lib/qada/plan";
import { DEFAULT_PATHS_STATE } from "../lib/paths/progress";
import { DEFAULT_MEMORIZE_STATE } from "../lib/memorize/plan";
import { backupFileName, checksumOf, createBackup, restoreBackup as restore } from "../lib/backup/backup";

const prayer = { enabled: false, atTime: true, beforeMinutes: 0, followupMinutes: 0, silent: false };
const defaultStore = {
  theme: "system", location: null, prayerLogs: {}, quranReader: { lastPage: 1, bookmarkPage: null, pagesReadByDate: {} },
  dailyLesson: { lastDate: null, streak: 0, best: 0 }, favorites: [], scoreEnabled: false,
  notificationPrefs: { enabled: false, prayers: { fajr: prayer }, messageCategories: { prayer: false }, dailyLimit: 3 },
  memorize: DEFAULT_MEMORIZE_STATE, fasting: DEFAULT_FASTING_STATE, qada: DEFAULT_QADA_STATE, paths: DEFAULT_PATHS_STATE, khatmaPlan: null,
} as unknown as AppStore;
const restoreBackup = (text: string, current: AppStore = defaultStore) => restore(text, current, defaultStore);

const filled = () => ({
  ...defaultStore,
  favorites: ["a", "b"],
  prayerLogs: { "2026-12-01": { fajr: "completed" as const } },
  dailyLesson: { lastDate: "2026-12-01", streak: 4, best: 9 },
  location: { name: "x", latitude: 1, longitude: 2 },
} as AppStore);

describe("backup and restore", () => {
  it("round-trips progress and leaves the device location out", () => {
    const code = createBackup(filled(), new Date("2026-12-02T10:00:00Z"));
    const r = restoreBackup(code);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.store.favorites).toEqual(["a", "b"]);
    expect(r.store.prayerLogs["2026-12-01"]?.fajr).toBe("completed");
    expect(r.store.dailyLesson.best).toBe(9);
    expect(r.store.location).toBeNull();
    expect(JSON.parse(code).data.location).toBeNull();
  });
  it("keeps the current location on restore", () => {
    const code = createBackup(filled());
    const r = restoreBackup(code, filled());
    expect(r.ok && r.store.location?.name).toBe("x");
  });
  it("accepts text with extra words around the backup", () => {
    expect(restoreBackup("Rafeeq backup:\n" + createBackup(filled()) + "\nthanks").ok).toBe(true);
  });
  it("rejects empty, broken, foreign, edited and newer backups", () => {
    const code = createBackup(filled());
    expect(restoreBackup("  ")).toEqual({ ok: false, reason: "empty" });
    expect(restoreBackup(code.slice(0, 80))).toEqual({ ok: false, reason: "not-json" });
    expect(restoreBackup('{"app":"other","data":{}}')).toEqual({ ok: false, reason: "not-rafeeq" });
    expect(restoreBackup(code.replace('"best":9', '"best":99'))).toEqual({ ok: false, reason: "corrupt" });
    const newer = JSON.parse(code); newer.version = 99;
    expect(restoreBackup(JSON.stringify(newer))).toEqual({ ok: false, reason: "newer-version" });
  });
  it("drops values with the wrong shape and fills missing keys from defaults", () => {
    const env = JSON.parse(createBackup(filled()));
    env.data.favorites = "oops";
    delete env.data.qada;
    env.checksum = checksumOf(JSON.stringify(Object.fromEntries(Object.entries(env.data).sort(([a], [b]) => (a < b ? -1 : 1)))));
    const r = restoreBackup(JSON.stringify(env));
    expect(r.ok).toBe(true);
    if (r.ok) { expect(r.store.favorites).toEqual([]); expect(r.store.qada).toBeTruthy(); }
  });
  it("sanitizes routine, adhkar reminders and journal like a normal app load", () => {
    const env = JSON.parse(createBackup(filled()));
    env.data.routine = { junk: 1 };
    env.data.adhkarReminders = "bad";
    env.data.journal = { entries: "nope", reminder: { enabled: true } };
    env.checksum = checksumOf(JSON.stringify(Object.fromEntries(Object.entries(env.data).sort(([a], [b]) => (a < b ? -1 : 1)))));
    const r = restore(JSON.stringify(env), defaultStore, { ...defaultStore, journal: { entries: [], reminder: { enabled: false, time: "21:00" } } } as unknown as AppStore);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(Array.isArray(r.store.journal.entries)).toBe(true);
    expect(r.store.journal.entries).toEqual([]);
    expect(r.store.routine).toBeTruthy();
    expect(r.store.adhkarReminders).toBeTruthy();
  });
  it("names the file by date", () => {
    expect(backupFileName(new Date("2026-12-02T10:00:00Z"))).toBe("rafeeq-backup-2026-12-02.json");
  });
});
