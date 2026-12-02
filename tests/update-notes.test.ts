import { describe, expect, it } from "vitest";
import { compareWithLatest } from "../lib/updates/compare";
import { buildLatestJson } from "../lib/updates/latest-json";
import { pickNotes } from "../lib/updates/notes";
import { WHATS_NEW_ITEMS } from "../lib/whats-new/content";

describe("ملاحظات التحديث", () => {
  it("تُختار بلغة التطبيق وترجع للأخرى عند الفراغ", () => {
    const l = { notes: ["أ", " ب ", ""], notesEn: ["a"] };
    expect(pickNotes(l, "ar")).toEqual(["أ", "ب"]);
    expect(pickNotes(l, "en")).toEqual(["a"]);
    expect(pickNotes({ notes: ["أ"] }, "en")).toEqual(["أ"]);
    expect(pickNotes({ notesEn: ["a"] }, "ar")).toEqual(["a"]);
  });
  it("متوافق مع الملف القديم بلا ملاحظات أو بقيم غير صالحة", () => {
    expect(pickNotes({}, "ar")).toEqual([]);
    expect(pickNotes(null, "en")).toEqual([]);
    expect(pickNotes({ notes: "x" as never, notesEn: [1, null] as never }, "ar")).toEqual([]);
  });
  it("compareWithLatest يمرّر الملاحظات كما هي", async () => {
    const r = await compareWithLatest(async () => ({ versionCode: 2000, apkUrl: "u", notes: ["أ"], notesEn: ["a"] }), 1000, false);
    expect(r.available).toBe(true);
    expect(r.latest?.notes).toEqual(["أ"]);
  });
  it("latest.json المولَّد يطابق مصدر ما الجديد", () => {
    const j = buildLatestJson({ versionName: "1.0.4", versionCode: 1234, apkUrl: "https://x/a.apk", size: 5 });
    expect(j.notes).toEqual(WHATS_NEW_ITEMS.map((i) => i.ar));
    expect(j.notesEn).toEqual(WHATS_NEW_ITEMS.map((i) => i.en));
    expect(j.notes.length).toBe(j.notesEn.length);
    expect(Object.keys(j)).toEqual(["versionName", "versionCode", "apkUrl", "size", "notes", "notesEn"]);
  });
});
