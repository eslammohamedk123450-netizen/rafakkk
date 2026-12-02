import { describe, expect, it } from "vitest";
import { PROPHETS_STORIES } from "../lib/content/prophets-stories-data";

const CHAPTER_RE = /^([a-z-]+)-ch(\d{2})$/;
const ORDINALS = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس"];
const CHAPTER_LABEL_RE = /^الفصل (الأول|الثاني|الثالث|الرابع|الخامس|السادس): /;
// أنبياء دُمجت فصولهم في قصة واحدة كاملة: مدخل واحد لكل نبي، صفحاته فصول مرقمة ٤–٦
const MERGED_FULL = ["adam", "idris", "nuh", "hud", "salih", "ibrahim", "shuaib", "musa", "harun", "dhulkifl", "dawud", "sulayman", "yusuf", "lut", "ismail", "ishaq", "yaqub", "ayyub"];
// الأنبياء المطلوب أن يغطى كل منهم بقصة كاملة من ٤ إلى ٦ فصول (بنية الفصول المرقمة، بانتظار الدمج)
const REQUIRED_FULL: string[] = [];

describe("قصص الأنبياء المدموجة: مدخل واحد لكل نبي", () => {
  it("لكل نبي مدخل واحد لا يتكرر، وعنوانه اسمه بلا رقم فصل", () => {
    for (const prophet of MERGED_FULL) {
      const matches = PROPHETS_STORIES.filter((story) => story.id === prophet);
      expect(matches.length, prophet).toBe(1);
      expect(matches[0].title, prophet).not.toContain("الفصل");
    }
  });

  it("صفحات كل قصة مدموجة فصول متسلسلة من ٤ إلى ٦، وكل صفحة تبدأ باسم فصلها", () => {
    for (const prophet of MERGED_FULL) {
      const story = PROPHETS_STORIES.find((s) => s.id === prophet)!;
      const seen: string[] = [];
      for (const page of story.pages) {
        const m = CHAPTER_LABEL_RE.exec(page.title ?? "");
        expect(m, `${prophet}: ${page.title}`).toBeTruthy();
        const ordinal = m![1];
        if (seen[seen.length - 1] !== ordinal) seen.push(ordinal);
      }
      expect(seen, prophet).toEqual(ORDINALS.slice(0, seen.length));
      expect(seen.length, prophet).toBeGreaterThanOrEqual(4);
      expect(seen.length, prophet).toBeLessThanOrEqual(6);
    }
  });

  it("كل فصل أربع صفحات على الأقل، والقصة ثلاثة دروس على الأقل", () => {
    for (const prophet of MERGED_FULL) {
      const story = PROPHETS_STORIES.find((s) => s.id === prophet)!;
      const perChapter = new Map<string, number>();
      for (const page of story.pages) {
        const ordinal = CHAPTER_LABEL_RE.exec(page.title ?? "")![1];
        perChapter.set(ordinal, (perChapter.get(ordinal) ?? 0) + 1);
      }
      for (const [ordinal, count] of perChapter) {
        expect(count, `${prophet} ${ordinal}`).toBeGreaterThanOrEqual(4);
      }
      expect(story.lessons?.length ?? 0, prophet).toBeGreaterThanOrEqual(3);
    }
  });

  it("لا يبقى للأنبياء المدموجين فصول منفصلة بالصيغة القديمة", () => {
    for (const story of PROPHETS_STORIES) {
      const m = CHAPTER_RE.exec(story.id);
      if (m) expect(MERGED_FULL, story.id).not.toContain(m[1]);
    }
  });
});

describe("قصص الأنبياء: بنية الفصول المرقمة", () => {
  const chapters = new Map<string, typeof PROPHETS_STORIES>();
  for (const story of PROPHETS_STORIES) {
    const match = CHAPTER_RE.exec(story.id);
    if (!match) continue;
    const list = chapters.get(match[1]) ?? [];
    list.push(story);
    chapters.set(match[1], list);
  }

  it("كل نبي من الأنبياء المطلوبين له أربعة إلى ستة فصول", () => {
    for (const prophet of REQUIRED_FULL) {
      const list = chapters.get(prophet) ?? [];
      expect(list.length, prophet).toBeGreaterThanOrEqual(4);
      expect(list.length, prophet).toBeLessThanOrEqual(6);
    }
  });

  it("فصول كل نبي متسلسلة الترقيم وعناوينها تحمل الترتيب الصحيح", () => {
    for (const [prophet, list] of chapters) {
      list.forEach((story, index) => {
        expect(story.id).toBe(`${prophet}-ch${String(index + 1).padStart(2, "0")}`);
        expect(story.title).toContain(`الفصل ${ORDINALS[index]}`);
      });
    }
  });

  it("كل فصل خمس صفحات على الأقل وثلاثة دروس على الأقل", () => {
    for (const [, list] of chapters) {
      for (const story of list) {
        expect(story.pages.length, story.id).toBeGreaterThanOrEqual(5);
        expect(story.lessons?.length ?? 0, story.id).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("سليمان: خمسة فصول بالترتيب المطلوب وبلا آيات إلياس", () => {
    const story = PROPHETS_STORIES.find((s) => s.id === "sulayman")!;
    const names: string[] = [];
    for (const page of story.pages) {
      const name = /^الفصل [^:]+: ([^—]+) — /.exec(page.title ?? "")![1].trim();
      if (names[names.length - 1] !== name) names.push(name);
      expect(page.ayah?.reference ?? "").not.toContain("الصافات");
    }
    expect(names).toEqual([
      "الميراث والملك",
      "الحكمة في القضاء",
      "النملة والهدهد وسبأ",
      "الابتلاء والأنابة",
      "بيت المقدس والوفاة",
    ]);
  });

  it("شعيب: لا يُنسب لقب خطيب الأنبياء إلى النبي صلى الله عليه وسلم بلا تضعيف", () => {
    const first = PROPHETS_STORIES.find((story) => story.id === "shuaib")!.pages[0].text;
    expect(first).toContain("ضعف");
  });
});

// نبي واحد بإدخال واحد: صفحات الإدخال فصوله بالترتيب، وعنوان كل صفحة يبدأ باسم الفصل
const SINGLE_ENTRY: Record<string, string> = {
  ilyas: "إلياس عليه السلام",
  alyasa: "اليسع عليه السلام",
  yunus: "يونس عليه السلام",
  zakariya: "زكريا عليه السلام",
  yahya: "يحيى عليه السلام",
  isa: "عيسى عليه السلام",
};

describe("قصص الأنبياء: إدخال واحد لكل نبي (المجموعة د)", () => {
  for (const [id, title] of Object.entries(SINGLE_ENTRY)) {
    it(`${id}: إدخال واحد بعنوان الاسم فقط وفصوله من أربعة إلى ستة بالترتيب`, () => {
      const entries = PROPHETS_STORIES.filter((story) => story.id === id);
      expect(entries).toHaveLength(1);
      const story = entries[0];
      expect(story.title).toBe(title);
      expect(story.pages.length).toBeGreaterThanOrEqual(5);
      expect((story.lessons ?? []).length).toBeGreaterThanOrEqual(3);
      const chapterNames: string[] = [];
      for (const page of story.pages) {
        const match = /^الفصل (\S+): (.+?) — /.exec(page.title ?? "");
        expect(match, page.title).not.toBeNull();
        if (chapterNames[chapterNames.length - 1] !== match![2]) chapterNames.push(match![2]);
        expect(ORDINALS.indexOf(match![1]), page.title).toBe(chapterNames.length - 1);
      }
      expect(chapterNames.length).toBeGreaterThanOrEqual(4);
      expect(chapterNames.length).toBeLessThanOrEqual(6);
      expect(new Set(chapterNames).size).toBe(chapterNames.length);
    });
  }

  it("لا بقايا من الإدخالات القديمة المتفرقة لهذه المجموعة", () => {
    for (const story of PROPHETS_STORIES) {
      expect(story.id).not.toMatch(/^(ilyas|alyasa|yunus|isa|zakariya-yahya)-ch\d{2}$/);
    }
  });
});
