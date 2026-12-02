import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ZAKAT_TOPICS } from "../lib/content/zakat-data";
import { ZAKAT_SECTIONS } from "../lib/content/zakat-sections";
import { calculateZakat, parseAmount } from "../lib/zakat/calc";

// حارس دليل الزكاة: الدروس الأساسية مقتطفات حرفية من فتاوى دار الإفتاء المؤرشفة، والأحاديث مطابقة لنسخ صحيح البخاري المؤرشفة.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const LESSONS: { fatwas: Record<string, string>; sources: Record<string, string[]>; excerpts: Record<string, string[]>; paragraphs: Record<string, string[]> } = read("zakat-lessons.json");
const HADITH: { items: Record<string, { fullText: string }> } = read("zakat-hadith.json");

const DIGITS = "٠١٢٣٤٥٦٧٨٩";
function arabicDigits(s: string): string {
  return s.replace(/(\d)\.(\d)/g, "$1٫$2").replace(/%/g, "٪").replace(/\d/g, (d) => DIGITS[Number(d)]);
}
function letters(value: string): string {
  return value.replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const words = (v: string) => v.split(/\s+/).map(letters).filter((w) => w.length > 0).join(" ");

describe("دليل الزكاة", () => {
  it("القسم مسجل وفيه خمسة عشر موضوعًا", () => {
    expect(ZAKAT_SECTIONS[0].topics?.length).toBe(15);
    expect(ZAKAT_TOPICS.map((t) => t.id)).toEqual(["who", "crops", "masarif", "takhir-zakat", "nisab-ayar", "urud-tijara", "zakat-huliy", "zakat-ashum", "zakat-ratib", "zakat-nisab", "zakat-hawl", "zakat-fitr", "zakat-aqarib", "zakat-tafadul", "zakat-mashiya"]);
  });

  it("الدرس الأساسي مقتطفات حرفية من فتاوى دار الإفتاء (مع تحويل الأرقام للعربية فقط)", () => {
    for (const topic of ZAKAT_TOPICS) {
      const excerpts = LESSONS.excerpts[topic.id];
      expect(topic.lesson.text, topic.id).toBe(excerpts.map(arabicDigits).join("  "));
      const full = LESSONS.sources[topic.id].map((k) => LESSONS.fatwas["dar-" + k]);
      for (const e of excerpts) expect(full.some((f) => f.includes(e)), `${topic.id}: مقتطف غير موجود حرفيًا`).toBe(true);
      expect(topic.lesson.reference).toContain("دار الإفتاء المصرية");
    }
  });

  it("نص كل حديث معروض موجود في نسخة صحيح البخاري المؤرشفة", () => {
    for (const topic of ZAKAT_TOPICS) {
      for (const item of topic.items.filter((i) => i.type === "hadith")) {
        const entry = HADITH.items[item.reference];
        expect(entry, item.reference).toBeDefined();
        expect(words(entry.fullText).includes(words(item.text)), item.reference).toBe(true);
        expect(item.reference).toMatch(/^صحيح البخاري/);
      }
    }
  });

  it("الدرس المبسط هو فقرات الأرشيف، بلا إنجليزية ولا روابط ولا أرقام لاتينية، وفيه إرشاد اسأل عالمًا", () => {
    for (const topic of ZAKAT_TOPICS) {
      expect(topic.plainLesson.text, topic.id).toBe(LESSONS.paragraphs[topic.id].join("\n\n"));
      const all = topic.plainLesson.text + topic.lesson.text + topic.title + topic.items.map((i) => i.text + i.reference).join(" ");
      expect(all).not.toMatch(/[A-Za-z0-9]|https?:|www\./);
      expect(topic.plainLesson.text).toMatch(/اسأل عالمًا/);
    }
  });

  it("أرقام الزروع مطابقة للفتوى: خمسة أوسق تساوي ٦١٢ كيلوجرامًا", () => {
    const crops = ZAKAT_TOPICS.find((t) => t.id === "crops")!;
    expect(crops.lesson.text).toContain("٦١٢ كيلوجرامًا");
  });
});

describe("حاسبة الزكاة", () => {
  it("تقرأ الأرقام العربية واللاتينية", () => {
    expect(parseAmount("٣٠٠٠")).toBe(3000);
    expect(parseAmount("1500.5")).toBe(1500.5);
    expect(parseAmount("١٢٫٥")).toBe(12.5);
    expect(parseAmount("1,000,000")).toBe(1000000);
    expect(parseAmount("٣,٠٠٠")).toBe(3000);
    expect(parseAmount("12,5")).toBe(12.5);
    expect(parseAmount("1,234.5")).toBe(1234.5);
    expect(parseAmount("abc")).toBe(0);
    expect(parseAmount("")).toBe(0);
  });

  const base = { goldPricePerGram: 3000, cash: 0, savedGoldSilverValue: 0, tradeGoods: 0, debtsDue: 0, deductDebts: false, yearPassed: true };

  it("لا زكاة تحت النصاب", () => {
    const r = calculateZakat({ ...base, cash: 254999 });
    expect(r.nisab).toBe(255000);
    expect(r.reachedNisab).toBe(false);
    expect(r.amount).toBe(0);
  });

  it("ربع العشر عند بلوغ النصاب والحول", () => {
    const r = calculateZakat({ ...base, cash: 200000, tradeGoods: 100000 });
    expect(r.due).toBe(true);
    expect(r.amount).toBe(7500);
  });

  it("الديون الحالّة تخصم فقط إذا اختار المستخدم ذلك", () => {
    const deducted = calculateZakat({ ...base, cash: 300000, debtsDue: 100000, deductDebts: true });
    expect(deducted.net).toBe(200000);
    expect(deducted.reachedNisab).toBe(false);
    const kept = calculateZakat({ ...base, cash: 300000, debtsDue: 100000, deductDebts: false });
    expect(kept.net).toBe(300000);
    expect(kept.reachedNisab).toBe(true);
  });

  it("لا زكاة قبل مرور الحول ولو بلغ النصاب", () => {
    const r = calculateZakat({ ...base, cash: 300000, yearPassed: false });
    expect(r.reachedNisab).toBe(true);
    expect(r.due).toBe(false);
    expect(r.amount).toBe(0);
  });

  it("بلا سعر للذهب لا يحسب شيئًا", () => {
    const r = calculateZakat({ ...base, goldPricePerGram: 0, cash: 1000000 });
    expect(r.needsPrice).toBe(true);
    expect(r.due).toBe(false);
  });
});

describe("روابط دروس الزكاة في المدرسة", () => {
  it("كل رابط يشير إلى موضوع موجود في قسم المعاملات والمال", async () => {
    const { SCHOOL_SECTIONS } = await import("../lib/content/school-sections");
    const src = readFileSync(new URL("../app/zakat.tsx", import.meta.url), "utf8");
    const links = [...src.matchAll(/section=([\w-]+)&topic=([\w-]+)/g)];
    expect(links.length).toBeGreaterThanOrEqual(5);
    for (const [, section, topic] of links) {
      const sec = SCHOOL_SECTIONS.find((s) => s.id === section);
      expect(sec?.topics?.some((t) => t.id === topic), topic).toBe(true);
    }
  });
});

describe("الدرس المبسط بلا نسبة للجهة داخل النص", () => {
  it("لا يقول: دار الإفتاء/الدار تقول، والمصدر في أسفل النص فقط", () => {
    for (const topic of ZAKAT_TOPICS) {
      const body = topic.plainLesson.text.replace(/إرشاد عام:.*$/s, "");
      expect(body, topic.id).not.toMatch(/دار الإفتاء|الدار|الأوقاف|بتقول|تقول/);
      expect(topic.lesson.reference).toContain("دار الإفتاء المصرية");
    }
  });
});
