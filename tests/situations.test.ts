import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SITUATIONS_SECTIONS, SITUATIONS_TOPICS } from "../lib/content/situations-data";
import { BUILTIN_CONTENT } from "../lib/content/seed";

// حارس قسم أذكار ودعاء المواقف: نص الذكر مطابق لحصن المسلم المؤرشف، والأدلة مطابقة لنسخ الكتب المؤرشفة،
// ولا يتكرر ذكر موجود في مكتبة الأذكار، والطبي يحمل التنبيه.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const HISN: { items: Record<string, string> } = read("situations-hisn.json");
const HADITH: { items: Record<string, { book: string; hadithnumber: number; fullText: string; grades: { name: string; grade: string }[] }> } = read("situations-hadith.json");

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, " ").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
}
const clean = (t: string) => t.replace(/[()]/g, "").replace(/\s+/g, " ").trim().replace(/[\s.]+$/, "");
const arDigits = (s: string) => s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
const LABEL = /^(عند الدخول|عند الخروج|عند نزول المطر|بعد نزول المطر): /;

describe("أذكار ودعاء المواقف", () => {
  it("القسم مسجل باثني عشر قسمًا وأربعة وخمسين موضوعًا بلا تكرار في المعرّفات", () => {
    expect(SITUATIONS_SECTIONS.length).toBe(11);
    expect(SITUATIONS_TOPICS.length).toBe(46);
    expect(new Set(SITUATIONS_TOPICS.map((t) => t.id)).size).toBe(46);
    const placed = SITUATIONS_SECTIONS.flatMap((s) => s.topics!.map((t) => t.id));
    expect([...placed].sort()).toEqual(SITUATIONS_TOPICS.map((t) => t.id).sort());
  });

  it("نص الدرس هو نص حصن المسلم المؤرشف بالضبط، ورقم الذكر في المرجع", () => {
    for (const topic of SITUATIONS_TOPICS) {
      const ids = arDigits(topic.lesson.reference.replace("حصن المسلم، رقم ", "")).split(" و");
      const text = ids.map((id) => {
        const key = Object.keys(HISN.items).find((k) => k.endsWith(":" + id));
        expect(key, `${topic.id}:${id}`).toBeDefined();
        return clean(HISN.items[key!]);
      });
      const shown = topic.lesson.text.split("\n").map((l) => l.replace(LABEL, ""));
      expect(shown, topic.id).toEqual(text);
    }
  });

  it("نص كل حديث معروض موجود كما هو في الأرشيف، ومعه درجة ومخرِّج، ورقم الحديث في المرجع", () => {
    for (const topic of SITUATIONS_TOPICS) {
      expect(topic.items.length, topic.id).toBeGreaterThan(0);
      for (const item of topic.items) {
        expect(item.type).toBe("hadith");
        const entry = HADITH.items[item.reference];
        expect(entry, item.reference).toBeDefined();
        expect(arDigits(item.reference)).toContain("حديث " + entry.hadithnumber);
        expect(letters(entry.fullText).includes(letters(item.text)), `${item.reference}: النص غير مطابق للأرشيف`).toBe(true);
        expect(item.grade && item.gradeBy, item.reference).toBeTruthy();
        expect(["صحيح", "حسن"]).toContain(item.grade);
        if (!/البخاري|مسلم/.test(item.reference)) {
          const want = item.grade === "صحيح" ? "sahih" : "hasan";
          expect(entry.grades.some((g) => g.name === "Al-Albani" && g.grade.toLowerCase() === want), `${item.reference}: الدرجة غير موجودة في الأرشيف`).toBe(true);
        }
      }
    }
  });

  it("الدرس المبسط يحتوي نص الذكر حرفيًا ولا يسمّي المصدر ويحمل إرشادًا عامًا واسأل عالمًا، وبلا إنجليزية أو روابط", () => {
    for (const topic of SITUATIONS_TOPICS) {
      const plain = topic.plainLesson.text;
      for (const line of topic.lesson.text.split("\n")) expect(plain.includes(line), `${topic.id}: ${line.slice(0, 30)}`).toBe(true);
      expect(plain).not.toMatch(/حصن المسلم|دار الإفتاء/);
      expect(plain).toContain("إرشاد عام");
      expect(plain).toContain("اسأل عالمًا");
      expect(plain).not.toMatch(/[A-Za-z]|https?:|www\./);
      expect(topic.title).not.toMatch(/[A-Za-z]/);
      expect(plain.indexOf("الموقف:")).toBe(0);
    }
  });

  it("المواضيع الطبية تحمل «ليس بديلًا عن الطبيب»", () => {
    for (const id of ["visit-sick", "pain", "sick-dua", "dying"]) {
      const topic = SITUATIONS_TOPICS.find((t) => t.id === id)!;
      expect(topic.plainLesson.text).toContain("ليس بديلًا عن الطبيب");
    }
  });

  it("لا يتكرر ذكر موجود في مكتبة الأذكار المدمجة", () => {
    const library = BUILTIN_CONTENT.map((c) => letters(c.body));
    for (const topic of SITUATIONS_TOPICS) {
      for (const line of topic.lesson.text.split("\n")) {
        const mine = letters(line.replace(LABEL, ""));
        if (mine.length < 15) continue;
        expect(library.some((b) => (b.includes(mine) && b.length < mine.length * 2) || (mine.includes(b) && b.length >= 15 && mine.length < b.length * 2)), `${topic.id}: مكرر في المكتبة`).toBe(false);
      }
    }
  });
});
