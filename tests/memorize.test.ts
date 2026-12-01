import { describe, expect, it } from "vitest";
import { HADITHS } from "../lib/content/hadith-data";
import { QURAN_SURAHS } from "../lib/quran";
import { RECITERS, ayahAudioUrl, basmalaText, hadithCandidates, quranCandidate, surahVerses, unitContent, wordsOf } from "../lib/memorize/content";
import {
  MAX_UNITS, addDays, createPlan, dueCountOn, dueToday, hasPlanFor, isComplete, markDone, nextUnitIndex, progress, removePlan, reminderTimes, renamePlan,
  setChunk, setStepDays, unitDate, unitsOf, upsertPlan, type Plan,
} from "../lib/memorize/plan";

const T = "2026-12-02";
const quran = (surah: number, from: number, to: number, today = T): Plan => {
  const c = quranCandidate(surah, from, to)!;
  return createPlan({ kind: c.kind, ref: c.ref, title: c.title, total: c.total }, today);
};

describe("خطة الحفظ: الإنشاء التلقائي", () => {
  it("آيات القرآن تُقسم إلى أيام بثلاث آيات ثم مراجعة كاملة، والنطاقات متصلة بلا ثغرة", () => {
    const plan = quran(2, 255, 262); // ثماني آيات
    const units = unitsOf(plan);
    expect(units.map((u) => u.kind)).toEqual(["learn", "learn", "learn", "review"]);
    expect(units[0]).toMatchObject({ start: 0, end: 2, title: "اليوم الأول" });
    expect(units[2]).toMatchObject({ start: 6, end: 7, title: "اليوم الثالث" });
    expect(units[3]).toMatchObject({ start: 0, end: 7, title: "المراجعة الكاملة" });
    let covered = 0;
    for (const u of units.filter((x) => x.kind === "learn")) { expect(u.start).toBe(covered); covered = u.end + 1; }
    expect(covered).toBe(plan.total);
  });
  it("الخطة الكبيرة لا تتجاوز حد الوحدات، والصغيرة لها وحدة واحدة ومراجعة", () => {
    expect(unitsOf(quran(2, 1, 286)).filter((u) => u.kind === "learn").length).toBeLessThanOrEqual(MAX_UNITS);
    const small = quran(112, 1, 2);
    expect(unitsOf(small).map((u) => u.kind)).toEqual(["learn", "review"]);
  });
  it("الأحاديث تقسم بالكلمات وتغطي النص كله", () => {
    const h = hadithCandidates()[0];
    const plan = createPlan({ kind: "hadith", ref: h.ref, title: h.title, total: h.total }, T);
    const units = unitsOf(plan).filter((u) => u.kind === "learn");
    expect(units[units.length - 1].end).toBe(h.total - 1);
    const text = (_kind: string, ref: string) => ({ text: HADITHS.find((x) => x.id === ref)!.text, source: "s" });
    const joined = units.map((u) => unitContent(plan, u, text)!.text).join(" ");
    expect(joined).toBe(wordsOf(h.text).join(" "));
  });
});

describe("خطة الحفظ: التعديل والتقدم", () => {
  it("الإتمام يحرك الوحدة التالية والمراجعة آخر وحدة، وتاريخ كل وحدة حسب الفاصل", () => {
    let plan = quran(2, 255, 262);
    expect(nextUnitIndex(plan)).toBe(0);
    plan = markDone(plan, 0); plan = markDone(plan, 0);
    expect(plan.done).toEqual([0]);
    expect(nextUnitIndex(plan)).toBe(1);
    plan = setStepDays(plan, 2);
    expect(unitDate(plan, 2)).toBe(addDays(T, 4));
    for (const i of [1, 2, 3]) plan = markDone(plan, i);
    expect(isComplete(plan)).toBe(true);
    expect(progress(plan)).toEqual({ done: 4, total: 4 });
    expect(setStepDays(plan, 5)).toBe(plan);
  });
  it("تغيير حجم اليوم يحفظ ما أُنجز فعلًا ولا يضيف إنجازًا لم يحدث", () => {
    let plan = quran(2, 1, 12); // 12 آية، 3 في اليوم: 4 وحدات
    plan = markDone(markDone(plan, 0), 1); // 6 آيات محفوظة
    const bigger = setChunk(plan, 6);
    expect(bigger.done).toEqual([0]);
    const smaller = setChunk(plan, 2);
    expect(smaller.done).toEqual([0, 1, 2]);
    expect(setChunk(plan, 3)).toBe(plan);
    expect(setChunk(plan, 50).chunk).toBe(12);
    const none = setChunk(quran(2, 1, 12), 6);
    expect(none.done).toEqual([]);
  });
  it("تعدد الخطط: إضافة وتحديث وحذف وعدم تكرار مادة قائمة", () => {
    const a = quran(2, 1, 5), b = quran(112, 1, 4);
    let plans = upsertPlan(upsertPlan([], a), b);
    expect(plans).toHaveLength(2);
    plans = upsertPlan(plans, renamePlan(a, "  البقرة  "));
    expect(plans[0].title).toBe("البقرة");
    expect(renamePlan(a, "   ")).toBe(a);
    expect(hasPlanFor(plans, "quran", a.ref)).toBe(true);
    expect(removePlan(plans, a.id)).toHaveLength(1);
  });
  it("المستحق اليوم: أول وحدة غير منجزة إن حان موعدها، وعدّ التذكير يضم المتأخر في اليوم الحالي", () => {
    const a = quran(2, 1, 6, "2026-11-30");
    const b = setStepDays(quran(112, 1, 4, T), 3);
    expect(dueToday([a, b], T).map((d) => d.plan.id)).toEqual([a.id, b.id]);
    const b2 = markDone(b, 0);
    expect(dueToday([b2], T)).toHaveLength(0);
    expect(dueCountOn([b2], addDays(T, 3), T)).toBe(1);
    expect(dueCountOn([a], T, T)).toBe(1);
    expect(dueCountOn([a], addDays(T, 20), T)).toBe(0);
  });
  it("مواعيد التذكير: تلقائي ثابت، ويدوي يرفض الصيغ الخاطئة والمكرر", () => {
    expect(reminderTimes({ enabled: true, mode: "auto", times: [] })).toEqual(["09:00", "19:00"]);
    expect(reminderTimes({ enabled: true, mode: "manual", times: ["20:30", "25:00", "20:30", "7:5", "06:15"] })).toEqual(["06:15", "20:30"]);
  });
});

describe("محتوى الوحدة والصوت", () => {
  it("نص الوحدة من المصحف حرفيًا مع أرقام الآيات، والبسملة لأول آية في السور ما عدا الفاتحة والتوبة", () => {
    const plan = quran(112, 1, 4);
    const [first] = unitsOf(plan);
    const content = unitContent(plan, first, () => undefined)!;
    expect(content.basmala).toBe(true);
    for (const v of surahVerses(112).slice(0, 3)) expect(content.text).toContain(v.text);
    expect(content.audio[0]).toEqual({ surah: 1, ayah: 1 });
    expect(content.audio).toHaveLength(4);
    expect(basmalaText().length).toBeGreaterThan(10);
    const mid = quran(2, 255, 258);
    expect(unitContent(mid, unitsOf(mid)[0], () => undefined)!.basmala).toBe(false);
    for (const surah of [1, 9]) {
      const p = quran(surah, 1, 3);
      expect(unitContent(p, unitsOf(p)[0], () => undefined)!.basmala).toBe(false);
    }
  });
  it("وحدة المراجعة تشمل كل الآيات، وسور المصحف تعدّ آياتها صحيحة", () => {
    const plan = quran(112, 1, 4);
    const review = unitsOf(plan).at(-1)!;
    expect(unitContent(plan, review, () => undefined)!.audio.filter((a) => a.surah === 112)).toHaveLength(4);
    for (const s of QURAN_SURAHS) expect(surahVerses(s.id).length, s.name).toBe(s.verseCount);
  });
  it("رابط التلاوة آية آية بصيغة صحيحة لكل قارئ، وحدود الآيات مرفوضة", () => {
    expect(ayahAudioUrl("Alafasy_128kbps", 2, 255)).toBe("https://everyayah.com/data/Alafasy_128kbps/002255.mp3");
    for (const r of RECITERS) expect(ayahAudioUrl(r.id, 1, 1)).toMatch(/^https:\/\/everyayah\.com\/data\/[\w-]+\/001001\.mp3$/);
    expect(quranCandidate(112, 1, 9)).toBeNull();
    expect(quranCandidate(0, 1, 2)).toBeNull();
    expect(quranCandidate(2, 5, 3)).toBeNull();
    expect(quranCandidate(112, 1, 4)?.title).not.toMatch(/[A-Za-z]|\d/);
  });
});
