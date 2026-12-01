import { describe, expect, it } from "vitest";
import { HADITHS } from "../lib/content/hadith-data";
import { BUILTIN_CONTENT } from "../lib/content/seed";
import { hadithCandidates, quranCandidate, resolveEntryText } from "../lib/memorize/content";
import {
  DEFAULT_MEMORIZE_STATE, REVIEW_INTERVALS_DAYS, addDays, addEntry, dueCountOn, dueEntries, entryId, markReviewed, removeEntry, reminderTimes, summarize, todayList,
} from "../lib/memorize/plan";

const T = "2026-12-02";
const base = () => addEntry(DEFAULT_MEMORIZE_STATE, { kind: "hadith", ref: HADITHS[0].id, title: "حديث" }, T);

describe("خطة الحفظ", () => {
  it("المادة الجديدة مستحقة اليوم ولا تتكرر إضافتها", () => {
    const s = base();
    expect(dueEntries(s, T)).toHaveLength(1);
    expect(addEntry(s, { kind: "hadith", ref: HADITHS[0].id, title: "حديث" }, T)).toBe(s);
  });
  it("الإتقان يباعد المراجعة حسب الفواصل المعلنة حتى الحفظ", () => {
    let s = base();
    const id = entryId("hadith", HADITHS[0].id);
    let day = T;
    for (let i = 0; i < REVIEW_INTERVALS_DAYS.length; i++) {
      s = markReviewed(s, id, true, day);
      expect(s.entries[id].nextDue).toBe(addDays(day, REVIEW_INTERVALS_DAYS[i]));
      expect(s.entries[id].status).toBe("learning");
      day = s.entries[id].nextDue;
    }
    s = markReviewed(s, id, true, day);
    expect(s.entries[id].status).toBe("memorized");
    expect(dueEntries(s, "2030-01-01")).toHaveLength(0);
    expect(summarize(s)).toEqual({ total: 1, memorized: 1, learning: 0 });
  });
  it("عدم الإتقان يرجع للبداية ويعيد غدًا", () => {
    let s = base();
    const id = entryId("hadith", HADITHS[0].id);
    s = markReviewed(s, id, true, T);
    s = markReviewed(s, id, false, "2026-12-05");
    expect(s.entries[id].stage).toBe(0);
    expect(s.entries[id].nextDue).toBe("2026-12-06");
  });
  it("المواد الجديدة محدودة بالعدد اليومي والمراجعات تظهر كلها", () => {
    let s = { ...DEFAULT_MEMORIZE_STATE, dailyNew: 2 };
    for (const h of HADITHS.slice(0, 5)) s = addEntry(s, { kind: "hadith", ref: h.id, title: h.id }, T);
    expect(todayList(s, T).fresh).toHaveLength(2);
    s = markReviewed(s, entryId("hadith", HADITHS[0].id), true, T);
    expect(todayList(s, addDays(T, 1)).reviews).toHaveLength(1);
  });
  it("الحذف يزيل المادة، وعدّ المستحق يضم المتأخر في اليوم الحالي", () => {
    const s = base();
    expect(dueCountOn(s, T, T)).toBe(1);
    expect(dueCountOn(s, addDays(T, 3), addDays(T, 3))).toBe(1);
    expect(dueCountOn(s, addDays(T, 2), addDays(T, 3))).toBe(0);
    expect(Object.keys(removeEntry(s, entryId("hadith", HADITHS[0].id)).entries)).toHaveLength(0);
  });
  it("مواعيد التذكير: تلقائي ثابت، ويدوي يرفض الصيغ الخاطئة والمكرر", () => {
    expect(reminderTimes({ enabled: true, mode: "auto", times: [] })).toEqual(["09:00", "19:00"]);
    expect(reminderTimes({ enabled: true, mode: "manual", times: ["20:30", "25:00", "20:30", "7:5", "06:15"] })).toEqual(["06:15", "20:30"]);
  });
});

describe("نصوص مواد الحفظ", () => {
  it("كل الأحاديث لها نص ومصدر، والنص كما في بيانات التطبيق", () => {
    const c = hadithCandidates();
    expect(c).toHaveLength(HADITHS.length);
    expect(resolveEntryText(entryId("hadith", HADITHS[0].id))?.text).toBe(HADITHS[0].text);
  });
  it("الآيات تؤخذ من المصحف داخل التطبيق ونطاقها محدود", () => {
    const c = quranCandidate(112, 1, 4);
    expect(c?.text.length).toBeGreaterThan(20);
    expect(c?.title).toContain("الآيات");
    expect(quranCandidate(112, 1, 9)).toBeNull();
    expect(quranCandidate(1, 1, 30)).toBeNull();
    expect(quranCandidate(0, 1, 2)).toBeNull();
    expect(quranCandidate(2, 5, 3)).toBeNull();
    expect(resolveEntryText("quran:112:1-4")?.text).toBe(c?.text);
  });
  it("الأذكار تحل من سجلات المكتبة بمصدرها", () => {
    const r = BUILTIN_CONTENT[0];
    expect(resolveEntryText(entryId("dhikr", r.id), (ref) => (ref === r.id ? { text: r.body, source: r.sourceName } : undefined))?.text).toBe(r.body);
    expect(resolveEntryText("dhikr:غير-موجود", () => undefined)).toBeUndefined();
  });
  it("العناوين الظاهرة بلا إنجليزية", () => {
    expect(quranCandidate(112, 1, 4)?.title).not.toMatch(/[A-Za-z]/);
  });
});
