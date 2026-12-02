import { describe, expect, it } from "vitest";
import { COMPANIONS_STORIES } from "../lib/content/companions-stories-data";

const CHAPTER_RE = /^([a-z-]+)-ch(\d{2})$/;
const ORDINALS = ["الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس"];
// الصحابة المطلوب أن يغطى كل منهم بقصة كاملة من ٤ إلى ٦ فصول
const REQUIRED_FULL = ["abubakr", "umar", "uthman", "ali"];

describe("قصص الصحابة: بنية الفصول المرقمة", () => {
  const chapters = new Map<string, typeof COMPANIONS_STORIES>();
  for (const story of COMPANIONS_STORIES) {
    const match = CHAPTER_RE.exec(story.id);
    if (!match) continue;
    const list = chapters.get(match[1]) ?? [];
    list.push(story);
    chapters.set(match[1], list);
  }

  it("كل صحابي من الصحابة المطلوبين له أربعة إلى ستة فصول", () => {
    for (const companion of REQUIRED_FULL) {
      const list = chapters.get(companion) ?? [];
      expect(list.length, companion).toBeGreaterThanOrEqual(4);
      expect(list.length, companion).toBeLessThanOrEqual(6);
    }
  });

  it("فصول كل صحابي متسلسلة الترقيم وعناوينها تحمل الترتيب الصحيح", () => {
    for (const [companion, list] of chapters) {
      list.forEach((story, index) => {
        expect(story.id).toBe(`${companion}-ch${String(index + 1).padStart(2, "0")}`);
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

  it("أبو بكر: فصوله الأربعة بالترتيب المطلوب", () => {
    const list = chapters.get("abubakr") ?? [];
    expect(list.map((story) => story.title)).toEqual([
      "أبو بكر الصديق رضي الله عنه · الفصل الأول: ثاني اثنين في الغار",
      "أبو بكر الصديق رضي الله عنه · الفصل الثاني: ماله ونفسه لله",
      "أبو بكر الصديق رضي الله عنه · الفصل الثالث: ثبات الجبل بعد الرحيل",
      "أبو بكر الصديق رضي الله عنه · الفصل الرابع: الخلافة والرحيل",
    ]);
  });

  it("عمر: فصوله الأربعة بالترتيب المطلوب", () => {
    const list = chapters.get("umar") ?? [];
    expect(list.map((story) => story.title)).toEqual([
      "عمر الفاروق رضي الله عنه · الفصل الأول: دعوة أجيبت",
      "عمر الفاروق رضي الله عنه · الفصل الثاني: أمير المؤمنين",
      "عمر الفاروق رضي الله عنه · الفصل الثالث: عام الرمادة",
      "عمر الفاروق رضي الله عنه · الفصل الرابع: شهادة في بلد الرسول",
    ]);
  });

  it("عثمان: فصوله الأربعة بالترتيب المطلوب", () => {
    const list = chapters.get("uthman") ?? [];
    expect(list.map((story) => story.title)).toEqual([
      "عثمان ذو النورين رضي الله عنه · الفصل الأول: صاحب الهجرتين",
      "عثمان ذو النورين رضي الله عنه · الفصل الثاني: جامع المصحف",
      "عثمان ذو النورين رضي الله عنه · الفصل الثالث: الحصار",
      "عثمان ذو النورين رضي الله عنه · الفصل الرابع: شهيد الدار",
    ]);
  });

  it("علي: فصوله الأربعة بالترتيب المطلوب", () => {
    const list = chapters.get("ali") ?? [];
    expect(list.map((story) => story.title)).toEqual([
      "علي بن أبي طالب رضي الله عنه · الفصل الأول: في بيت النبوة",
      "علي بن أبي طالب رضي الله عنه · الفصل الثاني: باب خيبر",
      "علي بن أبي طالب رضي الله عنه · الفصل الثالث: البيعة والخلافة",
      "علي بن أبي طالب رضي الله عنه · الفصل الرابع: الفتنة والشهادة",
    ]);
  });
});
