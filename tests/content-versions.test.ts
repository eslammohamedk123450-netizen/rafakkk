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
  id: "builtin-home-001",
  category: "dua",
  title: "ذكر جديد",
  body: "النص الأصلي الجديد",
  sourceName: "مصدر جديد",
  sourceReference: "مرجع جديد؛ صحيح",
  sourceUrl: "https://example.com/new",
};

const additionalBuiltin: ContentRecord = {
  id: "builtin-food-001",
  category: "dua",
  title: "ذكر طعام جديد",
  body: "نص دعاء الطعام",
  sourceName: "مصدر الطعام",
  sourceReference: "مرجع الطعام؛ حسن",
  sourceUrl: "https://example.com/food",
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
      favorites: ["builtin-existing", "builtin-home-001"],
      customDhikr: [{ id: "custom-1", title: "ذكري المخصص", body: "نصي", target: 33, category: "custom" }],
      dhikrCounts: {
        "builtin-existing": { "2026-12-01": 12 },
        "builtin-home-001": { "2026-12-01": 4 },
      },
      tasbeehCounts: { "custom-1": 7 },
      prayerLogs: { "2026-12-01": { fajr: "completed" } },
    };
    const staleBuiltin = {
      ...newBuiltin,
      title: "عنوان عدّله المستخدم",
      body: "نص حفظه المستخدم ولا يجوز استبداله",
      repetition: "ثلاث مرات",
      sourceName: "مصدر قديم",
      sourceReference: "مرجع قديم",
      origin: "builtin" as const,
    };
    const removedBuiltin: StoredContentRecord = {
      ...existingBuiltin,
      id: "builtin-removed",
      title: "بطاقة حذفت من المكتبة الأساسية",
    };
    storage.set("suly-local-content", JSON.stringify([existingBuiltin, staleBuiltin, published, removedBuiltin]));
    storage.set("suly-local-state:app", JSON.stringify(savedAppState));
    storage.set("suly-content-version", "builtin-3");

    expect(BUILTIN_CONTENT_VERSION).toBe("builtin-7");
    await installBuiltinContent([existingBuiltin, newBuiltin, additionalBuiltin], BUILTIN_CONTENT_VERSION);

    const entries = await getContentEntries();
    expect(entries).toHaveLength(4);
    expect(entries.find((entry) => entry.id === "builtin-existing")).toEqual(existingBuiltin);
    expect(entries.find((entry) => entry.id === "builtin-home-001")).toEqual({
      ...staleBuiltin,
      sourceName: newBuiltin.sourceName,
      sourceReference: newBuiltin.sourceReference,
    });
    expect(entries.find((entry) => entry.id === "builtin-food-001")).toEqual({
      ...additionalBuiltin,
      origin: "builtin",
    });
    expect(entries.find((entry) => entry.id === "published-entry")).toEqual(published);
    // سجل أساسي لم يعد يُشحن مع التطبيق يُحذف من المكتبة.
    expect(entries.find((entry) => entry.id === "builtin-removed")).toBeUndefined();
    expect(await getContentVersion()).toBe("builtin-7");
    expect(JSON.parse(storage.get("suly-local-state:app")!)).toEqual(savedAppState);

    await installBuiltinContent([existingBuiltin, newBuiltin, additionalBuiltin], BUILTIN_CONTENT_VERSION);
    expect(await getContentEntries()).toHaveLength(4);
    expect(JSON.parse(storage.get("suly-local-state:app")!)).toEqual(savedAppState);
  });
});
