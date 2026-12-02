import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  BUILTIN_PACK_REVISIONS, MAX_PACK_BYTES, PACK_SCHEMA, UNKNOWN_NET_MAX_BYTES, isActiveOn, netAllows, parseManifest, planDownloads,
  syncPacks, validatePackFile, verifyInstalled, validateSectionsData, validateStoriesData, type Manifest, type PackEntry, type SyncDeps,
} from "../lib/content-packs/core";
import { emitPacks, nextLock, sha256, type Lock, type NewLibrary } from "../lib/content-packs/build";
import { PACK_SOURCES } from "../lib/content-packs/sources";
import { STORIES, STORY_GROUPS } from "../lib/content/stories-data";

const lock = JSON.parse(readFileSync("lib/content-packs/lock.json", "utf8")) as Lock;
const libsDir = "content-packs-new";
const libs: NewLibrary[] = existsSync(libsDir)
  ? readdirSync(libsDir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(join(libsDir, f), "utf8")))
  : [];
const sha = "a".repeat(64);
const entry = (o: Partial<PackEntry> = {}): PackEntry => ({ id: "x", kind: "sections", revision: 2, file: "x.json", sha256: sha, size: 1000, minAppVersionCode: 0, schema: PACK_SCHEMA, builtin: true, ...o });
const man = (...packs: PackEntry[]): Manifest => ({ schema: PACK_SCHEMA, packs });

describe("حزم المحتوى: بوابة الجودة", () => {
  it("القفل مطابق للمحتوى الحالي (إن تغيّر المحتوى شغّل: npx tsx scripts/build-content-packs.ts)", () => {
    expect(nextLock(PACK_SOURCES, lock, libs)).toEqual(lock);
  });
  it("كل حزمة مدمجة تجتاز التحقق من البنية وحجمها ضمن الحد", () => {
    const { manifest, files } = emitPacks(PACK_SOURCES, lock, libs);
    expect(manifest.packs.length).toBe(PACK_SOURCES.length + libs.length);
    for (const p of manifest.packs) {
      const text = files[p.file];
      expect(Buffer.byteLength(text)).toBeLessThanOrEqual(MAX_PACK_BYTES);
      expect(sha256(text)).toBe(p.sha256);
      expect(validatePackFile(JSON.parse(text)), p.id).not.toBeNull();
    }
    expect(parseManifest(manifest)?.packs.length).toBe(manifest.packs.length);
  });
  it("أرقام الإصدارات المدمجة تأتي من القفل ولا تشمل المكتبات الجديدة", () => {
    expect(Object.keys(BUILTIN_PACK_REVISIONS).sort()).toEqual(PACK_SOURCES.map((s) => s.id).sort());
  });
  it("معرّف المكتبة الجديدة لا يطابق حزمة مدمجة، وكل نصوصها عربية", () => {
    const builtinIds = new Set(PACK_SOURCES.map((s) => s.id));
    const latin = (v: unknown, key = ""): string[] =>
      typeof v === "string" ? (["id", "icon", "art", "type", "kind"].includes(key) || !/[A-Za-z]/.test(v) ? [] : [v])
        : Array.isArray(v) ? v.flatMap((x) => latin(x, key))
        : v && typeof v === "object" ? Object.entries(v).flatMap(([k, x]) => latin(x, k)) : [];
    for (const l of libs) {
      expect(builtinIds.has(l.id), l.id).toBe(false);
      expect(latin([l.title, l.subtitle, l.footer, l.data]), l.id).toEqual([]);
    }
  });
});

describe("حزم المحتوى: المنطق", () => {
  it("المانيفست: يهمل الإدخالات غير السليمة ويرفض مخططًا مختلفًا", () => {
    expect(parseManifest({ schema: 99, packs: [] })).toBeNull();
    expect(parseManifest(man(entry(), entry({ file: "../evil.json" }), entry({ sha256: "zz" }), entry({ size: MAX_PACK_BYTES + 1 })))?.packs).toHaveLength(1);
  });
  it("لا تنزيل إلا لما هو أحدث من المدمج والمثبّت", () => {
    const m = man(entry({ id: "a", revision: 3 }), entry({ id: "b", revision: 2 }), entry({ id: "c", revision: 5 }));
    const plan = planDownloads(m, { a: 3, b: 1 }, { a: 1, b: 2, c: 1 }, 100, "wifi", false);
    expect(plan.map((p) => p.id)).toEqual(["c"]);
  });
  it("حزمة مدمجة غير معروفة لهذا التطبيق تُهمل، والمكتبة الجديدة مقبولة", () => {
    const m = man(entry({ id: "zzz", revision: 1 }), entry({ id: "newlib", revision: 1, builtin: false }));
    expect(planDownloads(m, {}, { a: 1 }, 100, "wifi", false).map((p) => p.id)).toEqual(["newlib"]);
  });
  it("لا تنزيل إن كانت نسخة التطبيق أقل من المطلوب", () => {
    expect(planDownloads(man(entry({ minAppVersionCode: 2000 })), {}, { x: 1 }, 1500, "wifi", false)).toHaveLength(0);
  });
  it("قواعد الشبكة: واي فاي فقط افتراضيًا، والمجهول للصغير فقط", () => {
    expect(netAllows("wifi", false, 5e6)).toBe(true);
    expect(netAllows("cellular", false, 10)).toBe(false);
    expect(netAllows("cellular", true, 5e6)).toBe(true);
    expect(netAllows("offline", true, 10)).toBe(false);
    expect(netAllows("unknown", false, UNKNOWN_NET_MAX_BYTES)).toBe(true);
    expect(netAllows("unknown", false, UNKNOWN_NET_MAX_BYTES + 1)).toBe(false);
  });
  it("الحزم الموسمية", () => {
    const e = { activeFrom: "2027-03-01", activeUntil: "2027-03-31" };
    expect(isActiveOn(e, "2027-02-28")).toBe(false);
    expect(isActiveOn(e, "2027-03-15")).toBe(true);
    expect(isActiveOn(e, "2027-04-01")).toBe(false);
    expect(isActiveOn({}, "2030-01-01")).toBe(true);
  });
  it("المدققات ترفض البيانات الناقصة", () => {
    expect(validateStoriesData({ groups: [], stories: [] })).toBeNull();
    expect(validateStoriesData({ groups: STORY_GROUPS, stories: [{ ...STORIES[0], group: "nope" }] })).toBeNull();
    expect(validateStoriesData({ groups: STORY_GROUPS, stories: STORIES })).not.toBeNull();
    expect(validateSectionsData([{ id: "s", title: "t", description: "d", topics: [{ id: "t" }] }])).toBeNull();
    expect(validateSectionsData([])).toBeNull();
  });
});

function fakeDeps(over: Partial<SyncDeps>, files: Record<string, string>) {
  const written: string[] = [];
  const deps: SyncDeps = {
    baseUrl: "https://h/content",
    fetchText: async (url) => { const k = url.replace("https://h/content/", ""); if (!(k in files)) throw new Error("404"); return files[k]; },
    sha256: async (t) => sha256(t),
    installedRevisions: async () => ({}),
    builtinRevisions: { ...BUILTIN_PACK_REVISIONS },
    writePack: async (e) => { written.push(e.id); },
    appVersionCode: 5000,
    net: "wifi",
    allowCellular: false,
    ...over,
  };
  return { deps, written };
}

describe("حزم المحتوى: المزامنة", () => {
  const id = Object.keys(BUILTIN_PACK_REVISIONS)[0];
  const newer = { ...lock, [id]: { revision: lock[id].revision + 1, key: "k" } };
  const src = PACK_SOURCES.find((s) => s.id === id)!;
  const { manifest, files } = emitPacks([src], newer, []);

  it("ينزّل الحزمة الأحدث فقط ويتحقق من البصمة ثم يكتبها", async () => {
    const { deps, written } = fakeDeps({}, { "manifest.json": JSON.stringify(manifest), ...files });
    const r = await syncPacks(deps);
    expect(r).toMatchObject({ checked: true, updated: [id], failed: [] });
    expect(written).toEqual([id]);
  });
  it("لا شيء يُنزَّل إن كان المثبّت أو المدمج مساويًا", async () => {
    const { deps, written } = fakeDeps({ installedRevisions: async () => ({ [id]: lock[id].revision + 1 }) }, { "manifest.json": JSON.stringify(manifest), ...files });
    expect((await syncPacks(deps)).updated).toEqual([]);
    expect(written).toEqual([]);
  });
  it("بصمة غير مطابقة: لا كتابة ويبقى المحتوى الحالي", async () => {
    const bad = { ...files, [manifest.packs[0].file]: files[manifest.packs[0].file] + " " };
    const { deps, written } = fakeDeps({}, { "manifest.json": JSON.stringify(manifest), ...bad });
    const r = await syncPacks(deps);
    expect(r.failed).toEqual([id]);
    expect(written).toEqual([]);
  });
  it("حزمة سليمة البصمة لكن ببنية فاسدة تُرفض", async () => {
    const text = JSON.stringify({ schema: PACK_SCHEMA, id, kind: "sections", revision: newer[id].revision, data: [{ id: 1 }] });
    const m = { schema: PACK_SCHEMA, packs: [{ ...manifest.packs[0], file: "bad.json", sha256: sha256(text), size: text.length }] };
    const { deps, written } = fakeDeps({}, { "manifest.json": JSON.stringify(m), "bad.json": text });
    expect((await syncPacks(deps)).failed).toEqual([id]);
    expect(written).toEqual([]);
  });
  it("بلا اتصال أو مانيفست غير متاح: لا يحدث شيء", async () => {
    expect((await syncPacks(fakeDeps({ net: "offline" }, {}).deps)).reason).toBe("offline");
    expect((await syncPacks(fakeDeps({}, {}).deps)).reason).toBe("manifest-unreachable");
    expect((await syncPacks(fakeDeps({}, { "manifest.json": "<html>" }).deps)).reason).toBe("manifest-unreachable");
  });
  it("بيانات الجوال: لا تنزيل افتراضيًا", async () => {
    const { deps, written } = fakeDeps({ net: "cellular" }, { "manifest.json": JSON.stringify(manifest), ...files });
    expect((await syncPacks(deps)).updated).toEqual([]);
    expect(written).toEqual([]);
  });
  it("مكتبة جديدة تُنزَّل ويُحفظ فهرسها", async () => {
    const lib: NewLibrary = { id: "demo-lib", kind: "sections", title: "تجربة", data: [{ id: "s1", title: "قسم", description: "وصف", topics: [{ id: "t1", title: "موضوع", icon: "star", plainLesson: { text: "نص" }, lesson: { text: "نص", reference: "مرجع" }, items: [] }] }] };
    const lk = nextLock([], {}, [lib]);
    const out = emitPacks([], lk, [lib]);
    let saved: PackEntry[] = [];
    const { deps, written } = fakeDeps({ saveIndex: async (e) => { saved = e; } }, { "manifest.json": JSON.stringify(out.manifest), ...out.files });
    expect((await syncPacks(deps)).updated).toEqual(["demo-lib"]);
    expect(written).toEqual(["demo-lib"]);
    expect(saved.map((e) => e.id)).toEqual(["demo-lib"]);
  });
});

describe("حزم المحتوى: ربط التطبيق", () => {
  const read = (p: string) => readFileSync(p, "utf8");
  it("SectionBrowser وشاشة القصص تقرآن من الحزمة وتعودان للمدمج", () => {
    expect(read("components/section-browser.tsx")).toContain("usePackSections(");
    expect(read("app/islamic-stories.tsx")).toContain("useStoriesContent(");
  });
  it("المزامنة تعمل صامتة عند التشغيل وتحترم واي فاي فقط", () => {
    expect(read("app/_layout.tsx")).toContain("<ContentPackSync />");
    expect(read("lib/content-packs/run.ts")).toContain("allowCellular");
    expect(read("modules/suly-net/android/src/main/java/expo/modules/sulynet/SulyNetModule.kt")).toContain("NET_CAPABILITY_NOT_METERED");
  });
});

describe("data packs", () => {
  it("challenges data validates and unknown data ids are rejected", async () => {
    const { validatePackFile } = await import("../lib/content-packs/core");
    const { CHALLENGES } = await import("../lib/content/challenges-data");
    expect(validatePackFile({ schema: PACK_SCHEMA, id: "challenges", kind: "data", revision: 2, data: CHALLENGES })).not.toBeNull();
    expect(validatePackFile({ schema: PACK_SCHEMA, id: "challenges", kind: "data", revision: 2, data: [{ id: "x" }] })).toBeNull();
    expect(validatePackFile({ schema: PACK_SCHEMA, id: "unknown-thing", kind: "data", revision: 2, data: [1] })).toBeNull();
  });
});

describe("facts pack", () => {
  it("builtin facts validate, and a newer loaded pack overrides factsIn", async () => {
    const { validatePackFile, BUILTIN_PACK_REVISIONS } = await import("../lib/content-packs/core");
    const { FACTS, factsIn } = await import("../lib/content/facts-data");
    const { setLoadedPack, clearLoadedPacks } = await import("../lib/content-packs/registry");
    expect(validatePackFile({ schema: PACK_SCHEMA, id: "facts", kind: "data", revision: 2, data: FACTS })).not.toBeNull();
    const one = [{ ...FACTS[0], answer: "اختبار" }];
    const rev = BUILTIN_PACK_REVISIONS.facts;
    setLoadedPack("facts", { schema: PACK_SCHEMA, id: "facts", kind: "data", revision: rev, data: one });
    expect(factsIn("all").length).toBe(FACTS.length); // not newer than builtin: ignored
    setLoadedPack("facts", { schema: PACK_SCHEMA, id: "facts", kind: "data", revision: rev + 1, data: one });
    expect(factsIn("all")).toEqual(one);
    clearLoadedPacks();
    expect(factsIn("all").length).toBe(FACTS.length);
  });
});

describe("pack-aware screens, search and daily lesson", () => {
  it("a newer sections pack replaces the built-in screen in search and daily lesson; clearing restores it", async () => {
    const { BUILTIN_PACK_REVISIONS, PACK_SCHEMA: SCH } = await import("../lib/content-packs/core");
    const { setLoadedPack, clearLoadedPacks } = await import("../lib/content-packs/registry");
    const { SCREENS, effectiveScreens, searchAll, buildSearchEntries } = await import("../lib/search");
    const { buildDailyLessonCatalog } = await import("../lib/daily-lesson");
    const base = buildSearchEntries().length;
    const baseLessons = buildDailyLessonCatalog().length;
    const target = SCREENS.find((s) => s.route === "/adab")!;
    const id = "adab";
    const section = { id: "s-test", title: "قسم تجريبي", description: "وصف", topics: [{ id: "t-test", title: "موضوع زنجبيلي فريد", icon: "star", plainLesson: { text: "نص مبسط" }, lesson: { text: "نص", reference: "مرجع" }, items: [] }] };
    setLoadedPack(id, { schema: SCH, id, kind: "sections", revision: BUILTIN_PACK_REVISIONS[id] + 1, data: [section] });
    expect(effectiveScreens().find((s) => s.route === "/adab")!.sections).toHaveLength(1);
    expect(searchAll("زنجبيلي فريد").length).toBeGreaterThan(0);
    expect(buildDailyLessonCatalog().some((l) => l.topicId === "t-test")).toBe(true);
    clearLoadedPacks();
    expect(effectiveScreens().find((s) => s.route === "/adab")!.sections).toBe(target.sections);
    expect(searchAll("زنجبيلي فريد")).toHaveLength(0);
    expect(buildSearchEntries().length).toBe(base);
    expect(buildDailyLessonCatalog().length).toBe(baseLessons);
  });
});

describe("motivation and hijri occasion packs", () => {
  it("builtin data validates; bad shapes are rejected", async () => {
    const { validatePackFile } = await import("../lib/content-packs/core");
    const { MOTIVATION_MESSAGES } = await import("../lib/content/motivation-messages");
    const { HIJRI_OCCASIONS, monthOccasions } = await import("../lib/content/hijri-occasions");
    const f = (id: string, data: unknown) => validatePackFile({ schema: PACK_SCHEMA, id, kind: "data", revision: 2, data });
    expect(f("motivation", MOTIVATION_MESSAGES)).not.toBeNull();
    expect(f("motivation", { prayer: ["x"] })).toBeNull();
    expect(f("hijri-occasions", HIJRI_OCCASIONS)).not.toBeNull();
    expect(f("hijri-occasions", [{ month: 13, day: 1, ar: "a", en: "b" }])).toBeNull();
    expect(monthOccasions(HIJRI_OCCASIONS, 9, 30, "ar").find((o) => o.endDay)).toMatchObject({ day: 21, endDay: 30 });
    expect(monthOccasions(HIJRI_OCCASIONS, 9, 29, "en")[0].title).toBe("First of Ramadan");
  });
});

describe("adhkar pack", () => {
  it("accepts only a superset of the built-in records", async () => {
    const { validatePackFile, BUILTIN_PACK_REVISIONS } = await import("../lib/content-packs/core");
    const { BUILTIN_CONTENT } = await import("../lib/content/seed");
    const { effectiveAdhkar, isSafeAdhkarPack } = await import("../lib/content/adhkar-pack");
    const { setLoadedPack, clearLoadedPacks } = await import("../lib/content-packs/registry");
    expect(validatePackFile({ schema: PACK_SCHEMA, id: "adhkar", kind: "data", revision: 2, data: BUILTIN_CONTENT })).not.toBeNull();
    const added = { ...BUILTIN_CONTENT[0], id: "pack-new-1", title: "ذكر جديد" };
    expect(isSafeAdhkarPack([...BUILTIN_CONTENT, added])).toBe(true);
    expect(isSafeAdhkarPack(BUILTIN_CONTENT.slice(1))).toBe(false);
    const load = (data: unknown) => setLoadedPack("adhkar", { schema: PACK_SCHEMA, id: "adhkar", kind: "data", revision: BUILTIN_PACK_REVISIONS.adhkar + 1, data });
    load([...BUILTIN_CONTENT, added]);
    expect(effectiveAdhkar()).toHaveLength(BUILTIN_CONTENT.length + 1);
    load(BUILTIN_CONTENT.slice(1)); // would delete records: refused
    expect(effectiveAdhkar()).toBe(BUILTIN_CONTENT);
    clearLoadedPacks();
    expect(effectiveAdhkar()).toBe(BUILTIN_CONTENT);
  });
});

describe("quiz pack", () => {
  it("builtin questions validate; duplicate or bad options rejected; override feeds buildSession", async () => {
    const { validatePackFile, BUILTIN_PACK_REVISIONS } = await import("../lib/content-packs/core");
    const { QUIZ_QUESTIONS } = await import("../lib/content/quiz-data");
    const { buildSession } = await import("../lib/quiz/logic");
    const { setLoadedPack, clearLoadedPacks } = await import("../lib/content-packs/registry");
    const f = (data: unknown) => validatePackFile({ schema: PACK_SCHEMA, id: "quiz", kind: "data", revision: 2, data });
    expect(f(QUIZ_QUESTIONS)).not.toBeNull();
    expect(f([{ ...QUIZ_QUESTIONS[0], wrong: [QUIZ_QUESTIONS[0].answer, "ب", "ج"] }])).toBeNull();
    const one = [QUIZ_QUESTIONS[0]];
    setLoadedPack("quiz", { schema: PACK_SCHEMA, id: "quiz", kind: "data", revision: BUILTIN_PACK_REVISIONS.quiz + 1, data: one });
    expect(buildSession("all", 50, 1)).toHaveLength(1);
    clearLoadedPacks();
    expect(buildSession("all", 50, 1).length).toBeGreaterThan(1);
  });
});

describe("hadith pack", () => {
  it("builtin validates; bad grade/category/duplicates rejected; override reaches search and filters", async () => {
    const { validatePackFile, BUILTIN_PACK_REVISIONS } = await import("../lib/content-packs/core");
    const { HADITHS, filterHadithsByCategory } = await import("../lib/content/hadith-data");
    const { activeHadiths } = await import("../lib/content/hadith-active");
    const { setLoadedPack, clearLoadedPacks } = await import("../lib/content-packs/registry");
    const f = (data: unknown) => validatePackFile({ schema: PACK_SCHEMA, id: "hadith", kind: "data", revision: 2, data });
    expect(f(HADITHS)).not.toBeNull();
    expect(f([{ ...HADITHS[0], grade: "ضعيف" }])).toBeNull();
    expect(f([{ ...HADITHS[0], category: "غير موجود" }])).toBeNull();
    expect(f([HADITHS[0], HADITHS[0]])).toBeNull();
    const one = [HADITHS[0]];
    setLoadedPack("hadith", { schema: PACK_SCHEMA, id: "hadith", kind: "data", revision: BUILTIN_PACK_REVISIONS.hadith + 1, data: one });
    expect(activeHadiths()).toEqual(one);
    expect(filterHadithsByCategory("الكل", activeHadiths())).toHaveLength(1);
    clearLoadedPacks();
    expect(activeHadiths()).toBe(HADITHS);
  });
});

describe("asma and kids-track packs", () => {
  it("are pack sources, and a kids-track pack reaches effectiveScreens", async () => {
    const { PACK_SOURCES } = await import("../lib/content-packs/sources");
    const { BUILTIN_PACK_REVISIONS, PACK_SCHEMA: SCH } = await import("../lib/content-packs/core");
    const { setLoadedPack, clearLoadedPacks } = await import("../lib/content-packs/registry");
    const { effectiveScreens, SCREENS } = await import("../lib/search");
    const ids = PACK_SOURCES.map((s) => s.id);
    for (const id of ["asma", "kids-track-duas", "kids-track-manners"]) expect(ids).toContain(id);
    const section = { id: "s-k", title: "قسم", description: "وصف", topics: [{ id: "t-k", title: "موضوع", icon: "star", plainLesson: { text: "نص" }, lesson: { text: "نص", reference: "مرجع" }, items: [] }] };
    setLoadedPack("kids-track-duas", { schema: SCH, id: "kids-track-duas", kind: "sections", revision: BUILTIN_PACK_REVISIONS["kids-track-duas"] + 1, data: [section] });
    const kt = effectiveScreens().find((s) => s.route === "/kids-track")!;
    expect(kt.sections[0].id).toBe("s-k");
    expect(kt.sections.length).toBeGreaterThan(1);
    clearLoadedPacks();
    expect(effectiveScreens().find((s) => s.route === "/kids-track")).toBe(SCREENS.find((s) => s.route === "/kids-track"));
  });
});

describe("حزم المحتوى: أعطال وتراجع", () => {
  const id = Object.keys(BUILTIN_PACK_REVISIONS)[0];
  const b = BUILTIN_PACK_REVISIONS[id];
  const mk = (rev: number) => {
    const lk = { ...lock, [id]: { revision: rev, key: "k" + rev } };
    return emitPacks([PACK_SOURCES.find((s) => s.id === id)!], lk, []);
  };
  const run = async (rev: number, over: Partial<SyncDeps>) => {
    const out = mk(rev);
    return fakeDeps(over, { "manifest.json": JSON.stringify(out.manifest), ...out.files });
  };

  it("انقطاع التنزيل: فشل الجلب لا يكتب شيئًا ولا يكسر بقية الحزم", async () => {
    const out = mk(b + 1);
    const { deps, written } = fakeDeps({ fetchText: async (u) => { if (u.endsWith("manifest.json")) return JSON.stringify(out.manifest); throw new Error("network dropped"); } }, {});
    expect(await syncPacks(deps)).toMatchObject({ checked: true, updated: [], failed: [id] });
    expect(written).toEqual([]);
  });
  it("التخزين ممتلئ: الكتابة تفشل فتُسجَّل فشلًا دون استثناء", async () => {
    const { deps } = await run(b + 1, { writePack: async () => { throw new Error("ENOSPC"); } });
    expect(await syncPacks(deps)).toMatchObject({ updated: [], failed: [id] });
  });
  it("حزمة مثبّتة ملفها ضاع تُعدّ غير مثبّتة فتُنزَّل من جديد", async () => {
    expect(await verifyInstalled({ a: 3, b: 4 }, async (x) => x === "a")).toEqual({ a: 3 });
    expect(await verifyInstalled({ a: 3 }, async () => { throw new Error("fs"); })).toEqual({});
    const { deps, written } = await run(b + 1, { installedRevisions: () => verifyInstalled({ [id]: b + 1 }, async () => false) });
    expect((await syncPacks(deps)).updated).toEqual([id]);
    expect(written).toEqual([id]);
  });
  it("تراجع المانيفست إلى إصدار أحدث من المدمج وأقدم من المثبّت: ينزّل ما في المانيفست", async () => {
    const { deps, written } = await run(b + 1, { installedRevisions: async () => ({ [id]: b + 5 }) });
    expect((await syncPacks(deps)).updated).toEqual([id]);
    expect(written).toEqual([id]);
  });
  it("تراجع المانيفست إلى المدمج: تُحذف الحزمة المثبّتة ويُستعمل المدمج", async () => {
    const removed: string[] = [];
    const { deps, written } = await run(b, { installedRevisions: async () => ({ [id]: b + 2 }), removePack: async (x) => { removed.push(x); } });
    const r = await syncPacks(deps);
    expect(removed).toEqual([id]);
    expect(r.removed).toEqual([id]);
    expect(written).toEqual([]);
  });
  it("فشل الحذف لا يوقف المزامنة", async () => {
    const { deps } = await run(b, { installedRevisions: async () => ({ [id]: b + 2 }), removePack: async () => { throw new Error("fs"); } });
    expect((await syncPacks(deps)).failed).toEqual([id]);
  });
  it("حزمة data لمعرّف لا يعرفه هذا الإصدار تُتجاهل ولا تُنزَّل أبدًا", () => {
    const m = { schema: PACK_SCHEMA, packs: [{ ...entry({ id: "future-thing", kind: "data", revision: 3 }), builtin: true }] };
    expect(planDownloads(m, {}, { "future-thing": 1 }, 5000, "wifi", false)).toEqual([]);
  });
  it("نسخة التطبيق أقدم من الحد الأدنى للحزمة: لا تنزيل", async () => {
    const out = mk(b + 1);
    out.manifest.packs[0].minAppVersionCode = 99999;
    const { deps, written } = fakeDeps({}, { "manifest.json": JSON.stringify(out.manifest), ...out.files });
    expect((await syncPacks(deps)).updated).toEqual([]);
    expect(written).toEqual([]);
  });
  it("مخطط مانيفست مختلف يُرفض كله", async () => {
    const out = mk(b + 1);
    const { deps } = fakeDeps({}, { "manifest.json": JSON.stringify({ ...out.manifest, schema: 99 }) });
    expect((await syncPacks(deps)).reason).toBe("manifest-invalid");
  });
  it("الحزمة التالفة على الجهاز لا تُستعمل: المدمج يبقى", async () => {
    const { setLoadedPack, clearLoadedPacks } = await import("../lib/content-packs/registry");
    const { packSectionsSync } = await import("../lib/content-packs/registry");
    clearLoadedPacks();
    const builtin = [{ id: "x" }];
    expect(packSectionsSync("adab", builtin)).toBe(builtin);
    setLoadedPack("adab", { schema: PACK_SCHEMA, id: "adab", kind: "sections", revision: b, data: [{ id: "y" }] }); // مساوية للمدمج: تُهمل
    expect(packSectionsSync("adab", builtin)).toBe(builtin);
    clearLoadedPacks();
  });
});
