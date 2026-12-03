import { describe, expect, it } from "vitest";
import { QURAN_SURAHS, getQuranPage } from "../lib/quran";
import { JUZ_COUNT, JUZ_STARTS, encodeRanges, expandRanges, juzRanges, mergeRanges, pageRanges, parseRanges, scopeTotal, surahRanges } from "../lib/memorize/scope";
import { unitContent, unitRangeLabel, quranCandidate } from "../lib/memorize/content";
import { ayahsOfUnit } from "../lib/memorize/coach";
import { addRecitation, chunkForDays, createPlan, daysForChunk, lastRecitation, markDone, recitationDue, recitationStats, unitsOf } from "../lib/memorize/plan";

describe("نطاق الحفظ المرن", () => {
  it("الأجزاء الثلاثون تغطي المصحف كله بلا تداخل ولا ثغرة", () => {
    let total = 0;
    for (let j = 1; j <= JUZ_COUNT; j++) { const r = juzRanges(j); expect(r.length).toBeGreaterThan(0); total += scopeTotal(r); }
    expect(total).toBe(6236);
    expect(JUZ_STARTS).toHaveLength(30);
  });
  it("بداية كل جزء تقع في صفحة المصحف المعروفة (عشرون صفحة تقريبًا لكل جزء)", () => {
    const pageOf = (s: number, a: number) => { for (let p = 1; p <= 604; p++) if (getQuranPage(p).some((v) => v.surah === s && v.ayah === a)) return p; return 0; };
    JUZ_STARTS.forEach(([s, a], i) => expect(Math.abs(pageOf(s, a) - (i === 0 ? 1 : i * 20 + 2))).toBeLessThanOrEqual(2));
  });
  it("الجزء الأول والأخير", () => {
    expect(juzRanges(1)[0]).toMatchObject({ surah: 1, from: 1 });
    expect(juzRanges(1).at(-1)).toMatchObject({ surah: 2, to: 141 });
    expect(juzRanges(30)[0]).toMatchObject({ surah: 78, from: 1 });
    expect(juzRanges(30).at(-1)).toMatchObject({ surah: 114, to: 6 });
    expect(juzRanges(0)).toEqual([]); expect(juzRanges(31)).toEqual([]);
  });
  it("صفحة واحدة ومدى صفحات وسورة", () => {
    expect(scopeTotal(pageRanges(1, 1))).toBe(getQuranPage(1).length);
    expect(scopeTotal(pageRanges(1, 2))).toBe(getQuranPage(1).length + getQuranPage(2).length);
    expect(pageRanges(5, 4)).toEqual([]); expect(pageRanges(1, 605)).toEqual([]);
    expect(surahRanges(2)).toEqual([{ surah: 2, from: 1, to: 286 }]);
    expect(surahRanges(200)).toEqual([]);
  });
  it("الترميز والقراءة والخليط", () => {
    const mix = [...surahRanges(112), ...surahRanges(113), { surah: 114, from: 1, to: 3 }];
    const ref = encodeRanges(mix);
    expect(parseRanges(ref)).toEqual(mix);
    expect(parseRanges("2:1-5")).toEqual([{ surah: 2, from: 1, to: 5 }]);
    expect(parseRanges("2:5-1")).toBeNull(); expect(parseRanges("115:1-2")).toBeNull(); expect(parseRanges("x")).toBeNull(); expect(parseRanges("")).toBeNull();
    expect(mergeRanges([{ surah: 112, from: 1, to: 3 }, { surah: 112, from: 2, to: 4 }, { surah: 1, from: 1, to: 2 }])).toEqual([{ surah: 1, from: 1, to: 2 }, { surah: 112, from: 1, to: 4 }]);
    expect(expandRanges(mix)).toHaveLength(4 + 5 + 3);
  });
  it("خطة بخليط من السور: نص الوحدة وآياتها وملصقها عبر حدود السور", () => {
    const ranges = [...surahRanges(112), ...surahRanges(113)];
    const plan = createPlan({ kind: "quran", ref: encodeRanges(ranges), title: "خليط", total: scopeTotal(ranges), chunk: 6 }, "2026-12-03");
    const units = unitsOf(plan);
    expect(units.filter((u) => u.kind === "learn")).toHaveLength(2);
    const c = unitContent(plan, units[0], () => undefined)!;
    expect(c.text).toContain("[سورة الفلق]");
    expect(c.basmala).toBe(true);
    expect(c.audio.map((a) => a.surah)).toEqual([1, 112, 112, 112, 112, 113, 113]);
    expect(ayahsOfUnit(plan, units[0])!.map((a) => `${a.surah}:${a.ayah}`)).toEqual(["112:1", "112:2", "112:3", "112:4", "113:1", "113:2"]);
    expect(unitRangeLabel(plan, units[0])).toBe("الإخلاص ١–٤، الفلق ١–٢");
  });
  it("الخطط القديمة بمقطع واحد تعمل كما كانت", () => {
    const c = quranCandidate(2, 255, 262)!;
    const plan = createPlan({ kind: c.kind, ref: c.ref, title: c.title, total: c.total }, "2026-12-03");
    expect(unitContent(plan, unitsOf(plan)[0], () => undefined)!.audio.map((a) => a.ayah)).toEqual([255, 256, 257]);
  });
  it("التوزيع على عدد الأيام", () => {
    expect(chunkForDays(30, 10)).toBe(3);
    expect(chunkForDays(31, 10)).toBe(4);
    expect(daysForChunk(31, 4)).toBe(8);
    expect(chunkForDays(5, 100)).toBe(1);
    const j = juzRanges(30);
    expect(daysForChunk(scopeTotal(j), chunkForDays(scopeTotal(j), 30))).toBeLessThanOrEqual(30);
  });
  it("التسميع: يسجل النتيجة ويحدد ما يحتاج تسميعًا", () => {
    const base = createPlan({ kind: "quran", ref: "112:1-4", title: "x", total: 4, chunk: 2 }, "2026-12-03");
    let p = markDone(markDone(base, 0), 1);
    expect(recitationDue(p, "2026-12-03")).toEqual([0, 1]);
    p = addRecitation(p, 0, "clean", "2026-12-03");
    p = addRecitation(p, 1, "hesitant", "2026-12-03");
    expect(recitationDue(p, "2026-12-03")).toEqual([]);
    expect(recitationDue(p, "2026-12-06")).toEqual([1]);
    p = addRecitation(p, 0, "redo", "2026-12-04");
    expect(lastRecitation(p, 0)?.result).toBe("redo");
    expect(recitationDue(p, "2026-12-04")).toEqual([0]);
    expect(recitationStats(p)).toEqual({ total: 3, clean: 1, hesitant: 1, redo: 1 });
    expect(addRecitation(p, 99, "clean", "2026-12-04")).toBe(p);
    expect(recitationStats({ ...p, recitations: "bad" as never }).total).toBe(0);
  });
});
