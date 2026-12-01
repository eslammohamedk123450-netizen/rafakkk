// معلومات دينية سريعة. معلومات المصحف والأذكار مشتقة آليًا من بيانات التطبيق، وإجابات الأحاديث مقتطفات حرفية من نص حديث كامل في data/source/facts-hadith.json (البخاري ومسلم).
// الاختبارات تعيد الحساب من المصدر وتقارن. لا يُضاف هنا نص ديني غير مأخوذ حرفيًا من مصدر مسمّى.
import { QURAN_SURAHS, QURAN_PAGE_COUNT, QURAN_SURAH_COUNT } from "../quran";
import type { MaterialCommunityIcons } from "@expo/vector-icons";
import { BUILTIN_CONTENT } from "./seed";
import { HADITH_FACTS } from "./facts-hadith.generated";

export type FactCategoryId = "quran-verses" | "quran-pages" | "quran-totals" | "adhkar-counts" | "arkan" | "salah" | "sawm" | "zakat" | "akhlaq";
export type FactIcon = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

export type FactCategory = { id: FactCategoryId; title: string; icon: FactIcon; sourceNote: string };
export type Fact = { id: string; category: FactCategoryId; question: string; answer: string; source: string };

export const FACT_CATEGORIES: FactCategory[] = [
  { id: "quran-verses", title: "عدد آيات السور", icon: "format-list-numbered", sourceNote: "مصحف المدينة، بيانات مشروع تنزيل داخل التطبيق" },
  { id: "quran-pages", title: "صفحات السور", icon: "book-open-page-variant-outline", sourceNote: "مصحف المدينة، ترقيم الصفحات في بيانات مشروع تنزيل داخل التطبيق" },
  { id: "quran-totals", title: "أرقام المصحف", icon: "counter", sourceNote: "مصحف المدينة، بيانات مشروع تنزيل داخل التطبيق" },
  { id: "adhkar-counts", title: "عدد مرات الأذكار", icon: "hands-pray", sourceNote: "حصن المسلم، سعيد بن علي بن وهف القحطاني" },
  { id: "arkan", title: "الأركان والإيمان", icon: "star-crescent", sourceNote: "صحيح البخاري وصحيح مسلم" },
  { id: "salah", title: "الصلاة والطهارة", icon: "mosque", sourceNote: "صحيح البخاري وصحيح مسلم" },
  { id: "sawm", title: "الصيام ورمضان", icon: "moon-waning-crescent", sourceNote: "صحيح البخاري وصحيح مسلم" },
  { id: "zakat", title: "الزكاة والصدقة والحج", icon: "hand-coin-outline", sourceNote: "صحيح البخاري وصحيح مسلم" },
  { id: "akhlaq", title: "الأخلاق والمعاملة", icon: "hand-heart-outline", sourceNote: "صحيح البخاري وصحيح مسلم" },
];

const DIGITS = "٠١٢٣٤٥٦٧٨٩";
export function arabicNumber(value: number): string {
  return String(value).replace(/\d/g, (d) => DIGITS[Number(d)]);
}

const QURAN_SOURCE = "المصحف المحلي في التطبيق، بيانات مشروع تنزيل (مصحف المدينة)";

function quranFacts(): Fact[] {
  const out: Fact[] = [];
  for (const surah of QURAN_SURAHS) {
    out.push({
      id: `verses-${surah.id}`,
      category: "quran-verses",
      question: `كم عدد آيات سورة ${surah.name}؟`,
      answer: arabicNumber(surah.verseCount),
      source: QURAN_SOURCE,
    });
    out.push({
      id: `page-${surah.id}`,
      category: "quran-pages",
      question: `في أي صفحة من مصحف المدينة تبدأ سورة ${surah.name}؟`,
      answer: arabicNumber(surah.startPage),
      source: QURAN_SOURCE,
    });
  }
  const verseTotal = QURAN_SURAHS.reduce((sum, s) => sum + s.verseCount, 0);
  out.push({ id: "total-surahs", category: "quran-totals", question: "كم عدد سور القرآن الكريم في المصحف؟", answer: arabicNumber(QURAN_SURAH_COUNT), source: QURAN_SOURCE });
  out.push({ id: "total-pages", category: "quran-totals", question: "كم عدد صفحات مصحف المدينة؟", answer: arabicNumber(QURAN_PAGE_COUNT), source: QURAN_SOURCE });
  out.push({ id: "total-verses", category: "quran-totals", question: "كم مجموع آيات المصحف بعدّ الأرقام المعتمدة في بيانات التطبيق؟", answer: arabicNumber(verseTotal), source: QURAN_SOURCE });
  return out;
}

function adhkarFacts(): Fact[] {
  const seen = new Set<string>();
  const out: Fact[] = [];
  for (const record of BUILTIN_CONTENT) {
    if (!record.repetition || /يُكَبِّرُ/.test(record.repetition)) continue;
    const key = record.title.trim();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      id: `adhkar-${record.id}`,
      category: "adhkar-counts",
      question: `كم مرة يُقال ذكر «${record.title}»؟`,
      answer: record.repetition,
      source: `${record.sourceName}، ${record.sourceReference}`,
    });
  }
  return out;
}

function hadithFacts(): Fact[] {
  return HADITH_FACTS.map((f) => ({ id: `hadith-${f.id}`, category: f.category, question: f.question, answer: f.answer, source: f.reference }));
}

export const FACTS: Fact[] = [...hadithFacts(), ...quranFacts(), ...adhkarFacts()];

export function factsIn(category: FactCategoryId | "all"): Fact[] {
  return category === "all" ? FACTS : FACTS.filter((fact) => fact.category === category);
}
