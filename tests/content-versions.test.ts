import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ContentRecord, StoredContentRecord } from "../lib/local-db/index.web";
import { BUILTIN_CONTENT_VERSION } from "../lib/content/seed";
import { getContentEntries, getContentVersion, installBuiltinContent } from "../lib/local-db/index.web";
import { isNewerPublishedVersion, validateContentPack } from "../lib/content/validation";

const storage = vi.hoisted(() => new Map<string, string>());

vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: async (key: string) => storage.get(key) ?? null,
    setItem: async (key: string, value: string) => {
      storage.set(key, value);
    },
  },
}));

const existingBuiltin: StoredContentRecord = {
  id: "builtin-existing",
  category: "morning",
  title: "ذكر قديم",
  body: "النص المحفوظ للمستخدم",
  sourceName: "مصدر",
  sourceReference: "مرجع",
  sourceUrl: "https://example.com/old",
  origin: "builtin",
};

const newBuiltin: ContentRecord = {
  id: "builtin-new",
  category: "evening",
  title: "ذكر جديد",
  body: "نص الذكر الجديد",
  sourceName: "مصدر جديد",
  sourceReference: "مرجع جديد",
  sourceUrl: "https://example.com/new",
};

describe("published content versions", () => {
  beforeEach(() => {
    storage.clear();
  });

  it("treats the first numeric server release as newer than built-in content", () => {
    expect(isNewerPublishedVersion("1", "builtin-1")).toBe(true);
  });

  it("rejects equal and older server versions", () => {
    expect(isNewerPublishedVersion("5", "5")).toBe(false);
    expect(isNewerPublishedVersion("4", "5")).toBe(false);
  });

  it("rejects invalid versions rather than risking a local downgrade", () => {
    expect(isNewerPublishedVersion("builtin-1", "5")).toBe(false);
    expect(isNewerPublishedVersion("not-a-version", "builtin-1")).toBe(false);
    expect(() => validateContentPack({ version: "builtin-1", entries: [] })).toThrow("رقم إصدار");
  });

  it("adds missing built-in entries for existing users without changing saved content or app data", async () => {
    const published: StoredContentRecord = {
      ...newBuiltin,
      id: "published-entry",
      title: "محتوى منشور",
      origin: "published",
    };
    const savedAppState = {
      favorites: ["builtin-existing"],
      customDhikr: [{ id: "custom-1", title: "ذكري المخصص", body: "نصي", target: 33, category: "custom" }],
      dhikrCounts: { "builtin-existing": { "2026-12-01": 12 } },
      tasbeehCounts: { "custom-1": 7 },
      prayerLogs: { "2026-12-01": { fajr: "completed" } },
    };
    const staleBuiltin = { ...newBuiltin, sourceName: "Hisn al-Muslim", sourceReference: "Hisn al-Muslim 89", origin: "builtin" as const };
    storage.set("suly-local-content", JSON.stringify([existingBuiltin, staleBuiltin, published]));
    storage.set("suly-local-state:app", JSON.stringify(savedAppState));
    storage.set("suly-content-version", "builtin-3");

    expect(BUILTIN_CONTENT_VERSION).toBe("builtin-4");
    await installBuiltinContent([existingBuiltin, newBuiltin], BUILTIN_CONTENT_VERSION);

    const entries = await getContentEntries();
    expect(entries).toHaveLength(3);
    expect(entries.find((entry) => entry.id === "builtin-existing")).toEqual(existingBuiltin);
    expect(entries.find((entry) => entry.id === "builtin-new")).toEqual({
      ...newBuiltin,
      origin: "builtin",
    });
    expect(entries.find((entry) => entry.id === "published-entry")).toEqual(published);
    expect(await getContentVersion()).toBe("builtin-4");
    expect(JSON.parse(storage.get("suly-local-state:app")!)).toEqual(savedAppState);

    await installBuiltinContent([existingBuiltin, newBuiltin], BUILTIN_CONTENT_VERSION);
    expect(await getContentEntries()).toHaveLength(3);
    expect(JSON.parse(storage.get("suly-local-state:app")!)).toEqual(savedAppState);
  });
});
