import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { QURAN_SCIENCES_TOPICS } from "../lib/content/quran-sciences-data";
import { QURAN_SCIENCES_SECTIONS } from "../lib/content/quran-sciences-sections";

// حارس قسم علوم القرآن والتجويد: كل عبارة مفتاحية في الدروس موجودة حرفيًا (بعد تطبيع الحروف) في نص الإتقان المؤرشف أو في نص الحديث المؤرشف.
const read = (name: string) => JSON.parse(readFileSync(new URL("../data/source/" + name, import.meta.url), "utf8"));
const ITQAN: { pages: Record<string, string> } = read("quran-sciences-itqan.json");
const HADITH: { items: Record<string, { fullText: string }> } = read("quran-sciences-hadith.json");

function letters(value: string): string {
  return value
    .replace(/[ً-ْ]/g, "").replace(/ٰ/g, "ا").replace(/ـ/g, "").replace(/ٱ/g, "ا")
    .replace(/[^ء-ي]/g, "").replace(/[ءأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
}
const norm = (v: string) => v.split(/\s+/).map(letters).filter(Boolean).join(" ");
const itqan = (ids: number[]) => norm(ids.map((i) => ITQAN.pages["it-" + i]).join("\n"));
const hadith = (ref: string) => norm(HADITH.items[ref].fullText);

// topic -> [مصدر الإتقان (أرقام الصفحات) أو مرجع الحديث، عبارة كما في المصدر]
const ANCHORS: Record<string, [string, string][]> = {
  "qs-nuzul": [
    ["it:27,28", "نزل إلى سماء الدنيا ليلة القدر جملة واحدة"],
    ["it:27,28", "أسانيدها كلها صحيحة"],
    ["it:31", "لنثبت به فؤادك"],
    ["it:31", "كان أميا لا يقرأ ولا يكتب"],
    ["h:صحيح البخاري، حديث ٤٩٩٣", "إنما نزل أول ما نزل منه سورة من المفصل فيها ذكر الجنة والنار"],
    ["it:32", "أن القرآن كان ينزل بحسب الحاجة"],
    ["h:صحيح البخاري، حديث ٢", "أحيانا يأتيني مثل صلصلة الجرس"],
    ["h:صحيح البخاري، حديث ٢", "وإن جبينه ليتفصد عرقا"],
    ["it:33", "ولم تجز القراءة بالمعنى"],
  ],
  "qs-awwal-akhir": [
    ["it:14", "أول ما نزل من القرآن اقرأ باسم ربك"],
    ["h:صحيح البخاري، حديث ٣", "ما يخزيك الله أبدا"],
    ["it:15", "آخر آية نزلت آية الربا"],
    ["it:15", "آخر سورة نزلت براءة"],
    ["it:15", "أحد وثمانون يوما"],
  ],
  "qs-jam": [
    ["it:42", "قبض النبي صلى الله عليه وسلم ولم يكن القرآن جمع في شيء"],
    ["h:صحيح البخاري، حديث ٤٩٨٦", "فتتبعت القرآن أجمعه من العسب واللخاف وصدور الرجال"],
    ["h:صحيح البخاري، حديث ٤٩٨٧", "فاكتبوه بلسان قريش فإنما نزل بلسانهم"],
    ["h:صحيح البخاري، حديث ٤٥٣٦", "لا أغير شيئا منه من مكانه"],
    ["it:42", "المشهور أنها خمسة"],
    ["it:44", "فجمهور العلماء على الثاني"],
  ],
  "qs-makki-madani": [
    ["it:5", "أشهرها أن المكي ما نزل قبل الهجرة والمدني ما نزل بعدها"],
    ["h:صحيح البخاري، حديث ٥٠٠٢", "ما أنزلت سورة من كتاب الله إلا أنا أعلم أين أنزلت"],
    ["it:8", "ما كان يا أيها الذين آمنوا أنزل بالمدينة"],
    ["it:8", "كل شيء نزل من القرآن فيه ذكر الأمم والقرون فإنما نزل بمكة"],
  ],
  "qs-asbab": [
    ["it:16", "العلم بالسبب يورث العلم بالمسبب"],
    ["h:صحيح البخاري، حديث ٤٩٥٠", "إني لأرجو أن يكون شيطانك قد تركك"],
    ["h:صحيح البخاري، حديث ٤٥٦٨", "فسألهم عن شيء فكتموه إياه"],
    ["it:18", "قصة إبطاء جبريل بسبب الجرو مشهورة"],
  ],
  "qs-tajweed": [
    ["it:79", "التجويد حلية القراءة وهو إعطاء الحروف حقوقها"],
    ["it:79", "جودوا القرآن"],
    ["it:79", "إلا أن الجلي يخل إخلالا ظاهرا"],
    ["it:79", "مثل رياضة الألسن والتكرار على اللفظ المتلقى من فم المحسن"],
    ["h:صحيح مسلم، حديث ٧٩٨", "الماهر بالقرآن مع السفرة الكرام البررة"],
    ["h:صحيح البخاري، حديث ٥٠٢٧", "خيركم من تعلم القرآن وعلمه"],
  ],
  "qs-noon-sakina": [
    ["it:74", "الهمزة والهاء والعين والحاء والغين والخاء"],
    ["it:74", "والإدغام في ستة حرفان بلا غنة وهما اللام والراء"],
    ["it:74", "وأربعة بغنة وهي النون والميم والياء والواو"],
    ["it:74", "والإقلاب عند حرف واحد وهو الباء"],
    ["it:74", "والإخفاء حالة بين الإدغام والإظهار ولا بد من الغنة معه"],
  ],
  "qs-madd": [
    ["h:صحيح البخاري، حديث ٥٠٤٥", "كان يمد مدا"],
    ["it:75", "فهو المتصل"],
    ["it:75", "فهو المنفصل"],
    ["it:75", "اتفق الجمهور على مده قدرا واحدا مشبعا من غير إفحاش"],
  ],
  "qs-adab-tilawa": [
    ["h:صحيح مسلم، حديث ٧٩١", "تعاهدوا هذا القرآن"],
    ["h:صحيح مسلم، حديث ٨٠٤", "اقرءوا القرآن فإنه يأتي يوم القيامة شفيعا لأصحابه"],
    ["it:105", "أفضلها ما كان في الصلاة ثم الليل ثم نصفه الأخير"],
    ["it:87", "ليس للاستعاذة حد ينتهى إليه"],
    ["it:90", "هذا كهذ الشعر"],
    ["it:91", "إذا مر بآية فيها تسبيح سبح"],
    ["h:صحيح البخاري، حديث ٥٠٢٣", "يتغنى بالقرآن"],
    ["h:صحيح البخاري، حديث ٥٠٥٠", "فإذا عيناه تذرفان"],
    ["it:95", "الإخفاء أفضل حيث خاف الرياء"],
    ["it:99", "ولا يجوز قراءة القرآن بالعجمية"],
    ["it:112", "أنسيتها"],
  ],
};

describe("علوم القرآن والتجويد", () => {
  it("القسم مسجل بثلاثة أقسام وأحد عشر درسًا، كلها في فصول ومصادرها في الأسفل", () => {
    expect(QURAN_SCIENCES_SECTIONS.length).toBe(3);
    expect(QURAN_SCIENCES_SECTIONS.flatMap((s) => s.topics ?? []).length).toBe(QURAN_SCIENCES_TOPICS.length);
    for (const t of QURAN_SCIENCES_TOPICS) {
      expect(t.lecture, t.id).toBeDefined();
      expect(t.lecture!.chapters.length, t.id).toBeGreaterThanOrEqual(3);
      expect(t.lecture!.sources.length, t.id).toBeGreaterThan(0);
    }
  });

  it("كل عبارة مفتاحية موجودة في المصدر المؤرشف", () => {
    for (const topic of QURAN_SCIENCES_TOPICS) {
      expect(ANCHORS[topic.id], topic.id).toBeDefined();
      for (const [src, phrase] of ANCHORS[topic.id]) {
        const hay = src.startsWith("it:") ? itqan(src.slice(3).split(",").map(Number)) : hadith(src.slice(2));
        expect(hay.includes(norm(phrase)), `${topic.id}: ${phrase}`).toBe(true);
      }
    }
  });

  it("نص الدرس عربي بلا مصادر مسماة داخل المتن ولا ضمائر الإسناد", () => {
    for (const t of QURAN_SCIENCES_TOPICS) {
      const l = t.lecture!;
      const all = [l.intro ?? "", ...l.chapters.flatMap((c) => [c.title, ...c.paragraphs])];
      for (const text of all) {
        expect(text, t.id).not.toMatch(/(السيوطي|الإتقان|صحيح البخاري|صحيح مسلم|إسلام ويب)/);
        expect(text, t.id).not.toMatch(/(حدثنا|أخبرنا)/);
      }
    }
  });
});
