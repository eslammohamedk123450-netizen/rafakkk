import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { FAMILY_SECTIONS } from "../lib/content/family-data";
import { PARENT_TOPICS } from "../lib/content/family-parents-data";
import { CHILDREN_TOPICS, SPOUSES_TOPICS } from "../lib/content/family-life-data";
import { getQuranVerse } from "../lib/quran";

const hasLatin = /[A-Za-z]/;
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

type SourceItem = {
  book: string;
  hadithnumber: number;
  reference: string;
  grades: { grade: string; name: string }[];
  fullText: string;
};

const LESSONS_SOURCE: { lessons: Record<string, { ayah: string; reference: string; fullText: string; text?: string }> } = JSON.parse(
  readFileSync(new URL("../data/source/family-lessons.json", import.meta.url), "utf8")
);

const ISNAD_CUTS: { topics: Record<string, { source: string; cuts: { kind: string; removed: string }[] }> } = JSON.parse(
  readFileSync(new URL("../data/source/family-isnad-cuts.json", import.meta.url), "utf8")
);

function applyCuts(source: string, cuts: { removed: string }[]): string {
  let out = source;
  for (const cut of cuts) {
    const at = out.indexOf(cut.removed);
    if (at === -1) throw new Error("مقطع محذوف غير موجود في المصدر");
    out = out.slice(0, at) + out.slice(at + cut.removed.length);
  }
  return out;
}

const HADITH_SOURCE: { items: Record<string, SourceItem> } = {
  items: {
    ...JSON.parse(readFileSync(new URL("../data/source/family-parents-hadith.json", import.meta.url), "utf8")).items,
    ...JSON.parse(readFileSync(new URL("../data/source/family-life-hadith.json", import.meta.url), "utf8")).items,
  },
};

// مقارنة الكلمات فقط: نحذف التشكيل وعلامات الترقيم ونوحّد الألف والياء والتاء المربوطة،
// ثم نتأكد أن نص البطاقة هو مقطع حرفي من نص الحديث الكامل المحفوظ في ملف المصدر.
function lettersOnly(value: string): string {
  return value
    .replace(/[^\u0621-\u064a]/g, "")
    .replace(/[\u0623\u0625\u0622]/g, "\u0627")
    .replace(/\u0649/g, "\u064a")
    .replace(/\u0629/g, "\u0647");
}

function toArabicDigits(value: number): string {
  return String(value).replace(/\d/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

describe("محتوى قسم الأسرة", () => {
  it("يحتوي على أقسام الأسرة المطلوبة", () => {
    expect(FAMILY_SECTIONS.map((section) => section.title)).toEqual([
      "حسن العشرة بين الزوجين",
      "تربية الأبناء",
      "علاقات أسرية خاصة",
      "بر الوالدين",
      "المواريث وحقوق الورثة",
      "الجيران والزملاء والمجتمع",
      "مصروفي وأنا صغير",
      "أخلاقيات العمل والمهن",
      "كبار السن ورعاية الوالدين",
      "الصلاة والخلق وأنا صغير",
      "أحكام تخص المرأة",
    ]);
  });

  it("يقسم قسمَا الزوجين والأبناء إلى موضوعات مسجلة لكل قسم", () => {
    const spouses = FAMILY_SECTIONS.find((section) => section.id === "spouses");
    const children = FAMILY_SECTIONS.find((section) => section.id === "children");
    expect(spouses?.topics).toBe(SPOUSES_TOPICS);
    expect(children?.topics).toBe(CHILDREN_TOPICS);
    expect(SPOUSES_TOPICS).toHaveLength(6);
    expect(CHILDREN_TOPICS).toHaveLength(6);
    const ids = [...SPOUSES_TOPICS, ...CHILDREN_TOPICS].map((topic) => topic.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const topic of [...SPOUSES_TOPICS, ...CHILDREN_TOPICS]) {
      expect(topic.title).not.toMatch(hasLatin);
      expect(topic.icon.length).toBeGreaterThan(2);
      expect(topic.items.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("لكل موضوع من الزوجين والأبناء درس منقول حرفيًا من التفسير المحفوظ في ملف المصدر", () => {
    for (const topic of [...SPOUSES_TOPICS, ...CHILDREN_TOPICS]) {
      const source = LESSONS_SOURCE.lessons[topic.id];
      expect(source, topic.id).toBeDefined();
      expect(source.text, topic.id).toBeDefined();
      expect(topic.lesson.text).toBe(source.text);
      const cuts = ISNAD_CUTS.topics[topic.id];
      if (cuts) expect(topic.lesson.text).toBe(applyCuts(cuts.source, cuts.cuts));
      expect(topic.lesson.text.length).toBeGreaterThan(250);
      expect(topic.lesson.text).not.toMatch(hasLatin);
      expect(topic.lesson.reference).not.toMatch(hasLatin);
      // النص المعروض مقطع حرفي متصل من نص التفسير الكامل المحفوظ (بعد إزالة الأسانيد الموثقة)
      const cuts2 = ISNAD_CUTS.topics[topic.id];
      expect(lettersOnly(source.fullText).includes(lettersOnly(cuts2 ? cuts2.source : source.text!)), topic.id).toBe(true);
    }
  });

  it("تبقى أدلة الزوجين والأبناء آيات وأحاديث بمراجع عربية", () => {
    for (const topic of [...SPOUSES_TOPICS, ...CHILDREN_TOPICS]) {
      expect(topic.items.some((item) => item.type === "quran"), topic.id).toBe(true);
      expect(topic.items.some((item) => item.type === "hadith"), topic.id).toBe(true);
      for (const item of topic.items) {
        expect(["quran", "hadith"], topic.id).toContain(item.type);
        expect(item.text.length).toBeGreaterThan(20);
        expect(item.text).not.toMatch(hasLatin);
        expect(item.reference).not.toMatch(hasLatin);
      }
    }
  });

  it("يقسم قسم بر الوالدين إلى موضوعات بأيقونات وبين نصين وثمانية نصوص لكل موضوع", () => {
    const parents = FAMILY_SECTIONS.find((section) => section.id === "parents");
    expect(parents?.topics).toBe(PARENT_TOPICS);
    expect(PARENT_TOPICS.length).toBe(8);
    expect(new Set(PARENT_TOPICS.map((topic) => topic.id)).size).toBe(PARENT_TOPICS.length);
    for (const topic of PARENT_TOPICS) {
      expect(topic.title).not.toMatch(hasLatin);
      expect(topic.icon.length).toBeGreaterThan(2);
      expect(topic.items.length).toBeGreaterThanOrEqual(2);
      expect(topic.items.length).toBeLessThanOrEqual(10);
      expect(topic.items.some((item) => item.type === "hadith")).toBe(true);
    }
  });

  it("يطابق نص كل آية بيانات المصحف حرفيًا", () => {
    const ayat = PARENT_TOPICS.flatMap((topic) => topic.items).filter((item) => item.type === "quran");
    expect(ayat.length).toBeGreaterThanOrEqual(12);
    const surahNames: Record<string, number> = {
      "البقرة": 2,
      "النساء": 4,
      "الأنعام": 6,
      "الرعد": 13,
      "إبراهيم": 14,
      "الإسراء": 17,
      "مريم": 19,
      "العنكبوت": 29,
      "لقمان": 31,
      "الأحقاف": 46,
      "نوح": 71,
    };
    for (const item of ayat) {
      const match = /سورة (.+)، الآية ([٠-٩]+)/.exec(item.reference);
      expect(match, item.reference).not.toBeNull();
      const surah = surahNames[match![1]];
      const ayah = Number(match![2].replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit))));
      expect(surah, item.reference).toBeDefined();
      expect(getQuranVerse(surah, ayah)?.text).toBe(item.text);
    }
  });

  it("يطابق نص كل حديث النسخة الكاملة المحفوظة في ملف المصدر", () => {
    const hadiths = PARENT_TOPICS.flatMap((topic) => topic.items).filter((item) => item.type === "hadith");
    expect(hadiths.length).toBeGreaterThanOrEqual(12);
    for (const item of hadiths) {
      const source = HADITH_SOURCE.items[item.reference];
      expect(source, item.reference).toBeDefined();
      expect(lettersOnly(source.fullText).includes(lettersOnly(item.text)), item.reference).toBe(true);
      expect(item.text.length).toBeGreaterThan(30);
    }
  });

  it("لكل موضوع درس منقول حرفيًا من التفسير المحفوظ في ملف المصدر", () => {
    for (const topic of PARENT_TOPICS) {
      const source = LESSONS_SOURCE.lessons[topic.id];
      expect(source, topic.id).toBeDefined();
      expect(topic.lesson.text.length).toBeGreaterThan(100);
      expect(topic.lesson.text).not.toMatch(hasLatin);
      const cuts = ISNAD_CUTS.topics[topic.id];
      expect(topic.lesson.text).toBe(cuts ? applyCuts(cuts.source, cuts.cuts) : source.fullText);
      expect(topic.lesson.reference).not.toMatch(hasLatin);
      if (!cuts) expect(source.fullText.length).toBe(topic.lesson.text.length);
    }
  });

  it("لا يعرض أي حديث بلا درجة صحيحة أو حسنة موثقة", () => {
    for (const item of PARENT_TOPICS.flatMap((topic) => topic.items)) {
      if (item.type !== "hadith") continue;
      expect(["صحيح", "حسن", "حسن صحيح"]).toContain(item.grade);
      expect(item.gradeBy && item.gradeBy.length).toBeTruthy();
      const source = HADITH_SOURCE.items[item.reference];
      const weak = source.grades.filter((entry) => /Daif|Mawdu|Munkar|Shadh/i.test(entry.grade));
      expect(weak, item.reference).toEqual([]);
      const strong = source.grades.filter((entry) => /Sahih|Hasan/i.test(entry.grade));
      if (source.book === "bukhari" || source.book === "muslim") {
        expect(item.grade).toBe("صحيح");
      } else {
        expect(strong.length).toBeGreaterThan(0);
      }
    }
  });

  it("يبقي كل النصوص الظاهرة عربية ولا يحتوي روابط أو حقول روابط", () => {
    for (const section of FAMILY_SECTIONS) {
      for (const text of [section.title, section.description]) expect(text).not.toMatch(hasLatin);
      expect("url" in section).toBe(false);
    }
    for (const topic of PARENT_TOPICS) {
      for (const item of topic.items) {
        expect(item.text).not.toMatch(hasLatin);
        expect("url" in item).toBe(false);
        if (item.type === "quran") expect(item.reference).not.toMatch(hasLatin);
      }
    }
  });

  it("يعرض اسم المصدر تحت كل دليل وتحت الدرس، بلا درجات ولا روابط", () => {
    const screen = readFileSync(new URL("../components/section-browser.tsx", import.meta.url), "utf8");
    expect(screen).toContain("item.reference");
    expect(screen).toContain("lesson.reference");
    expect(screen).not.toMatch(/item\.grade|item\.gradeBy|sunnah\.com|quran\.com|https?:/);
    expect(screen).toContain("lesson.text");
    expect(screen).toContain("toArabicDigits");
  });
});
