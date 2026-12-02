import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { QURAN_SURAHS } from "../lib/quran";
import { SURAH_INTROS } from "../lib/content/surah-intros-data";
import { SURAH_INTROS_SECTIONS } from "../lib/content/surah-intros-sections";

// حارس قسم تعريف بسور القرآن: كل عبارة مفتاحية موجودة حرفيًا (بعد تطبيع الحروف) في المصدر المؤرشف.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const ITQAN: { pages: Record<string, string> } = read("surah-intros-itqan.json");
const HADITH: { items: Record<string, { fullText: string }> } = read("surah-intros-hadith.json");
const IK: { openings: Record<string, string> } = read("surah-intros-ik.json");

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const norm = (v: string) => v.split(/\s+/).map(letters).filter(Boolean).join(" ");
const itqan = (ids: number[]) => norm(ids.map((i) => ITQAN.pages["it-" + i]).join("\n"));
const hadith = (ref: string) => norm(HADITH.items[ref].fullText);
const ik = (n: number) => norm(IK.openings["ik-" + n]);

const DISPUTED = new Set([1, 13, 22, 64, 76, 83, 89, 90, 92, 97, 98, 99, 100, 102, 107, 112]);
const MADANI = new Set([2, 3, 4, 5, 8, 9, 24, 33, 47, 48, 49, 57, 58, 59, 60, 61, 62, 63, 65, 66, 108, 110, 113, 114]);

const chapterText = (id: string) => {
  const t = SURAH_INTROS.find((x) => x.id === id)!;
  return norm([t.plainLesson.text, t.lecture!.intro ?? "", ...t.lecture!.chapters.flatMap((c) => [c.title, ...c.paragraphs])].join("\n"));
};

// عبارات المكي والمدني من قوائم الإتقان وتحرير المختلف فيه
const ITQAN_ANCHORS: [number[], string][] = [
  [[5], "أشهرها أن المكي ما نزل قبل الهجرة والمدني ما نزل بعدها"],
  [[5], "سورة الأنعام نزلت بمكة جملة واحدة"],
  [[5], "نزلت بمكة سورة الأعراف ويونس وهود ويوسف"],
  [[5], "ونزل بالمدينة سورة الأنفال وبراءة والنور والأحزاب"],
  [[5], "فإنهن مدنيات"],
  [[6], "سورة الفاتحة الأكثرون على أنها مكية"],
  [[6], "سورة الكوثر الصواب أنها مدنية"],
  [[6], "المعوذتان المختار أنهما مدنيتان"],
  [[6], "سورة الرعد تقدم من طريق مجاهد"],
  [[6], "هي مختلطة فيها مدني ومكي وهو قول الجمهور"],
];

// سورة -> [مرجع الحديث، عبارة من الدرس موجودة في نص الحديث]
const HADITH_ANCHORS: Record<number, [string, string][]> = {
  1: [["صحيح البخاري، حديث ٤٤٧٤", "هي السبع المثاني والقرآن العظيم الذي أوتيته"]],
  2: [
    ["صحيح مسلم، حديث ٨١٠", "الله لا إله إلا هو الحي القيوم"],
    ["صحيح مسلم، حديث ٨٠٤", "الزهراوين البقرة وسورة آل عمران"],
    ["صحيح مسلم، حديث ٧٨٠", "ينفر من البيت الذي تقرأ فيه سورة البقرة"],
    ["صحيح البخاري، حديث ٥٠٠٩", "من قرأ بالآيتين من آخر سورة البقرة في ليلة كفتاه"],
  ],
  3: [["صحيح مسلم، حديث ٨٠٤", "تحاجان عن أصحابهما"]],
  5: [["صحيح البخاري، حديث ٤٥", "لو علينا معشر اليهود نزلت لاتخذنا ذلك اليوم عيدا"]],
  18: [["صحيح مسلم، حديث ٨٠٩", "من حفظ عشر آيات من أول سورة الكهف عصم من الدجال"]],
  32: [["صحيح البخاري، حديث ٨٩١", "الم تنزيل السجدة"]],
  48: [["صحيح البخاري، حديث ٤١٧٧", "سورة لهي أحب إلي مما طلعت عليه الشمس"]],
  50: [["صحيح مسلم، حديث ٨٧٣", "يقرؤها كل يوم جمعة"]],
  53: [
    ["صحيح البخاري، حديث ١٠٧٠", "فسجد بها"],
    ["صحيح البخاري، حديث ١٠٧٠", "كفا من حصى"],
  ],
  62: [["صحيح مسلم، حديث ٨٧٧", "إذا جاءك المنافقون"]],
  63: [["صحيح مسلم، حديث ٨٧٧", "إذا جاءك المنافقون"]],
  76: [["صحيح البخاري، حديث ٨٩١", "هل أتى على الإنسان"]],
  112: [
    ["صحيح البخاري، حديث ٥٠١٣", "إنها لتعدل ثلث القرآن"],
    ["صحيح مسلم، حديث ٨١١", "أن يقرأ في ليلة ثلث القرآن"],
  ],
  113: [["صحيح البخاري، حديث ٥٠١٧", "جمع كفيه"]],
  114: [["صحيح البخاري، حديث ٥٠١٧", "إذا أوى إلى فراشه"]],
};

// عبارات من الدرس موجودة في مطلع تفسير ابن كثير للسورة
const IK_ANCHORS: Record<number, string[]> = {
  1: ["السبع المثاني"],
  4: ["لهن أحب إلي من الدنيا جميعا", "سلوني عن سورة النساء فإني قرأت القرآن وأنا صغير"],
  7: ["أنا الله أفصل"],
  8: ["نزلت في بدر", "الفرس من النفل والسلب من النفل"],
  10: ["أنا الله أرى", "هذه آيات القرآن المحكم المبين"],
  11: ["شيبتني هود وأخواتها", "كامل صورة ومعنى"],
  12: ["لا يصح لضعف إسناده بالكلية"],
  16: ["صيغة الماضي الدال على التحقق والوقوع لا محالة", "لا نعلم أحدا استعجل الفرائض والشرائع قبل وجودها"],
  17: ["إنهن من العتاق الأول وهن من تلادي", "وكان يقرأ كل ليلة"],
  19: ["أن جعفر بن أبي طالب رضي الله عنه قرأ صدر هذه السورة على النجاشي وأصحابه", "الم اسم من أسماء القرآن"],
  20: ["طوبى لأمة ينزل عليهم هذا", "بمعنى يا رجل"],
  21: ["هن من العتاق الأول وهن من تلادي", "لا يعملون لها ولا يستعدون من أجلها"],
  22: ["قبل قيام الناس من أجداثهم", "كائنة في آخر عمر الدنيا"],
  23: ["من أقامهن دخل الجنة", "هكذا كان خلق رسول الله"],
  24: ["تنبيه على الاعتناء بها ولا ينفي ما عداها", "بينا الحلال والحرام والأمر والنهي"],
  25: ["البركة المستقرة الدائمة الثابتة", "والغي والرشاد والحلال والحرام"],
  28: ["طسم المائتين", "عليكم بمن أخذها من رسول الله"],
  34: ["لا تخفى عليه خافية", "خبير بخلقه حكيم بأمره"],
  35: ["كنت لا أدري ما فاطر السماوات والأرض", "يعني حسن الصوت"],
  36: ["قلب القرآن يس", "من قرأ يس في ليلة أصبح مغفورا له"],
  37: ["ويؤمنا بالصافات", "وهي الملائكة"],
  39: ["لا مرية فيه ولا شك", "المنيع الجناب"],
  42: ["أثرا غريبا عجيبا منكرا", "ضعيف جدا ومنقطع"],
  44: ["أصبح يستغفر له سبعون ألف ملك", "إني قد خبأت خبأ فما هو"],
  47: ["أبطلها وأذهبها"],
  49: ["لا تقولوا خلاف الكتاب والسنة", "لا تفتاتوا على رسول الله"],
  51: ["لا تسألوني عن آية في كتاب الله", "قال الريح"],
  52: ["فما سمعت أحدا أحسن صوتا", "الجبل الذي يكون فيه أشجار"],
  54: ["بعثت والساعة هكذا", "ما أعماركم في أعمار من مضى"],
  55: ["فكانوا أحسن مردودا منكم", "أول مفصل ابن مسعود"],
  56: ["الطبيب أمرضني", "لم تصبه فاقة أبدا"],
  57: ["آية أفضل من ألف آية", "من الحيوانات والنباتات"],
  5: ["المائدة"],
  6: ["جملة"],
  18: ["الدجال"],
  26: ["الجامعة"],
  33: ["الأحزاب"],
  40: ["الحواميم"],
  48: ["الحديبية"],
  53: ["النجم"],
  59: ["بني النضير"],
  63: ["المنافقون"],
  67: ["تبارك"],
  76: ["الإنسان"],
  80: ["الأعمى"],
  85: ["البروج"],
  96: ["اقرأ"],
  103: ["العصر"],
  108: ["الكوثر"],
  110: ["إذا جاء نصر الله"],
  111: ["أبي لهب"],
  114: ["الوسواس الخناس"],
};

describe("تعريف بسور القرآن", () => {
  it("مئة وأربعة عشر درسًا في خمس مجموعات، بترتيب المصحف وأسمائه", () => {
    expect(SURAH_INTROS.length).toBe(114);
    expect(SURAH_INTROS_SECTIONS.length).toBe(5);
    expect(SURAH_INTROS_SECTIONS.flatMap((s) => s.topics ?? []).length).toBe(114);
    for (let n = 1; n <= 114; n++) {
      const t = SURAH_INTROS[n - 1];
      expect(t.id).toBe("si-" + n);
      expect(t.title).toBe("سورة " + QURAN_SURAHS[n - 1].name);
      expect(t.lecture, t.id).toBeDefined();
      expect(t.lecture!.chapters.length, t.id).toBeGreaterThanOrEqual(2);
      expect(t.lecture!.sources.length, t.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("كل سورة موسومة مكية أو مدنية أو مختلفًا فيها كما في قوائم الإتقان", () => {
    for (let n = 1; n <= 114; n++) {
      const text = chapterText("si-" + n);
      if (DISPUTED.has(n)) {
        expect(text, "si-" + n).toContain(norm("اختلف العلماء فيها"));
      } else if (MADANI.has(n)) {
        expect(text, "si-" + n).toContain(norm("وهي مدنية"));
      } else {
        expect(text, "si-" + n).toContain(norm("وهي مكية"));
      }
    }
  });

  it("قوائم المكي والمدني موجودة في نص الإتقان المؤرشف", () => {
    for (const [ids, phrase] of ITQAN_ANCHORS) {
      expect(itqan(ids).includes(norm(phrase)), phrase).toBe(true);
    }
  });

  it("كل فضل مذكور موجود في نص الحديث المؤرشف من الصحيحين", () => {
    for (const [n, anchors] of Object.entries(HADITH_ANCHORS)) {
      const text = chapterText("si-" + n);
      for (const [ref, phrase] of anchors) {
        expect(text.includes(norm(phrase)), `si-${n}: ${phrase}`).toBe(true);
        expect(hadith(ref).includes(norm(phrase)), `si-${n}: ${phrase} @ ${ref}`).toBe(true);
      }
    }
    // لا فضل إلا لمن له حديث في الصحيحين
    for (const t of SURAH_INTROS) {
      const n = Number(t.id.slice(3));
      const hasMerit = t.lecture!.chapters.some((c) => c.title === "من فضلها");
      expect(hasMerit, t.id).toBe(n in HADITH_ANCHORS);
    }
  });

  it("موضوعات السور المختارة موجودة في مطلع تفسير ابن كثير المؤرشف", () => {
    for (const [n, phrases] of Object.entries(IK_ANCHORS)) {
      const text = chapterText("si-" + n);
      for (const phrase of phrases) {
        expect(text.includes(norm(phrase)), `si-${n}: ${phrase}`).toBe(true);
        expect(ik(Number(n)).includes(norm(phrase)), `si-${n}: ${phrase} @ ik`).toBe(true);
      }
    }
  });

  it("نص الدرس عربي بلا مصادر مسماة داخل المتن ولا ضمائر الإسناد", () => {
    for (const t of SURAH_INTROS) {
      const all = [t.plainLesson.text, t.lecture!.intro ?? "", ...t.lecture!.chapters.flatMap((c) => [c.title, ...c.paragraphs])];
      for (const text of all) {
        expect(text, t.id).not.toMatch(/(السيوطي|الإتقان|ابن كثير|تفسير القرآن العظيم|صحيح البخاري|صحيح مسلم|إسلام ويب)/);
        expect(text, t.id).not.toMatch(/(حدثنا|أخبرنا)/);
      }
    }
  });
});
