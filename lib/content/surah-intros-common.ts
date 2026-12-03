// أدوات بناء دروس «تعريف بسور القرآن». كل سورة درس في فصول: اسمها ونزولها، ثم موضوعها،
// ثم فضلها إن ورد فيه حديث صحيح من الصحيحين فقط. النصوص مأخوذة من مصادر قرأتُها وراجعتُها:
// تفسير ابن كثير (مقدمات السور)، والإتقان في علوم القرآن (المكي والمدني)، وصحيح البخاري وصحيح مسلم للفضل.
// المصادر تُكتب في أسفل كل درس بخط صغير، لا داخل المتن.
import { QURAN_SURAHS } from "../quran";
import type { FamilyTopic, LectureChapter } from "./family-parents-data";

export const IBN_KATHIR = "ابن كثير، تفسير القرآن العظيم";
export const ITQAN = "السيوطي، الإتقان في علوم القرآن";

export type SurahKind = "مكية" | "مدنية" | "مختلف فيها";

export type SurahIntroSpec = {
  kind: SurahKind;
  // خلاصة الخلاف وترجيحه عندما تكون السورة مختلفًا فيها.
  dispute?: string;
  // أسماء أخرى مشهورة للسورة، إن وُجدت.
  names?: string;
  // فقرات موضوع السورة.
  theme: string[];
  // فضل ثابت بحديث صحيح من الصحيحين فقط.
  merit?: { paragraphs: string[]; source: string };
  // فصل إضافي من أخبار النزول أو معنى الفاتحة، من مطلع تفسير ابن كثير المؤرشف.
  extra?: { title: string; paragraphs: string[] };
  // مصادر إضافية تُكتب في سطر المصادر أسفل الدرس.
  extraSources?: string[];
};

export const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
export const ar = (value: number): string => String(value).replace(/\d/g, (d) => AR_DIGITS[Number(d)]);

export function surahTopic(n: number, spec: SurahIntroSpec): FamilyTopic {
  const meta = QURAN_SURAHS[n - 1];
  if (!meta || meta.id !== n) throw new Error("سورة غير موجودة في بيانات المصحف: " + n);

  const title = "سورة " + meta.name;
  const count = "آياتها " + ar(meta.verseCount);
  const kindText =
    spec.kind === "مكية"
      ? count + "، وهي مكية، أي أنها نزلت قبل الهجرة النبوية."
      : spec.kind === "مدنية"
        ? count + "، وهي مدنية، أي أنها نزلت بعد الهجرة النبوية."
        : count + "، وقد اختلف العلماء فيها: فمن قائل إنها مكية، ومن قائل إنها مدنية.";

  const introParas: string[] = [];
  if (spec.names) introParas.push(spec.names);
  introParas.push(spec.kind === "مختلف فيها" && spec.dispute ? kindText + " " + spec.dispute : kindText);

  const chapters: LectureChapter[] = [
    { title: "اسمها ونزولها", icon: "book-open-page-variant-outline", art: "book", paragraphs: introParas },
    { title: "موضوع السورة", icon: "lightbulb-on-outline", art: "lamp", paragraphs: [spec.theme[0]] },
    { title: "ومما تضمنته", icon: "format-list-bulleted", paragraphs: spec.theme.slice(1) },
  ];
  if (spec.extra) {
    chapters.push({ title: spec.extra.title, icon: "book-open-page-variant-outline", art: "scroll", paragraphs: spec.extra.paragraphs });
  }
  const sources = [IBN_KATHIR, ITQAN];
  if (spec.merit) {
    chapters.push({ title: "من فضلها", icon: "star-outline", art: "scroll", paragraphs: spec.merit.paragraphs });
    sources.push(spec.merit.source);
  }

  const firstTheme = spec.theme[0].split("۔")[0];
  if (spec.extraSources) sources.push(...spec.extraSources);
  return {
    id: "si-" + n,
    title,
    icon: "book-open-variant",
    plainLesson: {
      text:
        title +
        ": " +
        (spec.kind === "مختلف فيها" ? "مختلف في كونها مكية أو مدنية" : spec.kind) +
        "، " +
        count +
        ". " +
        spec.theme[0] +
        " درس في فصول.",
    },
    lesson: { text: "", reference: IBN_KATHIR },
    items: [],
    lecture: { intro: spec.theme[0], chapters, sources },
  };
}
