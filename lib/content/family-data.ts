import { getQuranVerse } from "../quran";

export type FamilyEvidence = {
  type: "quran";
  text: string;
  reference: string;
};

export type FamilyPoint = {
  id: string;
  title: string;
  paragraph: string;
  evidence: FamilyEvidence;
};

export type FamilySection = {
  id: string;
  title: string;
  description: string;
  points: FamilyPoint[];
};

function verse(surah: number, ayah: number, reference: string): FamilyEvidence {
  const source = getQuranVerse(surah, ayah);
  if (!source) {
    throw new Error("آية غير موجودة في بيانات المصحف");
  }
  return {
    type: "quran",
    text: source.text,
    reference,
  };
}


function verseExcerpt(
  surah: number,
  ayah: number,
  excerpt: string,
  reference: string
): FamilyEvidence {
  const source = getQuranVerse(surah, ayah);
  if (!source) {
    throw new Error("آية غير موجودة في بيانات المصحف");
  }
  const start = source.text.indexOf(excerpt);
  if (start === -1) {
    throw new Error("المقطع المطلوب غير موجود حرفيًا في بيانات المصحف");
  }
  return {
    type: "quran",
    text: source.text.slice(start, start + excerpt.length),
    reference,
  };
}

export const FAMILY_SECTIONS: FamilySection[] = [
  {
    id: "spouses",
    title: "حسن العشرة بين الزوجين",
    description: "تذكير بمعاني المودة والرحمة والاحترام والتعاون في الحياة المشتركة.",
    points: [
      {
        id: "spouses-kindness",
        title: "المودة والرحمة",
        paragraph: "تقوم الحياة الزوجية على المودة والرحمة، لا على كثرة المطالب أو تبادل اللوم. ويعين اللطف والاهتمام المتبادل على أن يكون البيت موضع سكن وطمأنينة.",
        evidence: verse(30, 21, "سورة الروم، الآية ٢١"),
      },
      {
        id: "spouses-good-company",
        title: "المعروف في التعامل",
        paragraph: "ليكن الحديث بين الزوجين بالكلمة الطيبة، وليحرص كل منهما على مراعاة الآخر وتقدير ما يبذله. فالمعروف يظهر في المواقف اليومية الصغيرة قبل الكبيرة.",
        evidence: verse(4, 19, "سورة النساء، الآية ١٩"),
      },
      {
        id: "spouses-closeness",
        title: "اللباس بين الزوجين",
        paragraph: "تصوّر الآية العلاقة الزوجية بصورة اللباس؛ بما فيها من قرب وستر وسكن. وهذا يذكّر الطرفين بأن العلاقة شراكة متبادلة، وليست مسؤولية طرف واحد.",
        evidence: verseExcerpt(2, 187, "هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ", "سورة البقرة، الآية ١٨٧"),
      },
      {
        id: "spouses-family-prayer",
        title: "الدعاء للأسرة",
        paragraph: "من جميل ما يجمع الأسرة أن يدعو الزوجان بصلاح البيت وراحة القلب والذرية الطيبة. والدعاء يفتح باب الرجاء ويذكّر الجميع بأن الخير من الله.",
        evidence: verse(25, 74, "سورة الفرقان، الآية ٧٤"),
      },
    ],
  },
  {
    id: "children",
    title: "تربية الأبناء",
    description: "معانٍ تربوية تساعد على بناء الإيمان والخلق والرفق داخل البيت.",
    points: [
      {
        id: "children-guidance",
        title: "العناية بأهل البيت",
        paragraph: "تبدأ التربية بالقدوة والكلمة الطيبة والمتابعة الهادئة. ويحرص الوالدان على تعليم الأبناء ما ينفعهم، وتهيئة بيئة تعينهم على الخير.",
        evidence: verse(66, 6, "سورة التحريم، الآية ٦"),
      },
      {
        id: "children-faith",
        title: "غرس الإيمان",
        paragraph: "علّم أبناءك أن يتوجهوا إلى الله وحده، واشرح لهم المعاني بلغة تناسب أعمارهم. وتكون النصيحة أقرب إلى القلب حين تصحبها المحبة والقدوة الحسنة.",
        evidence: verse(31, 13, "سورة لقمان، الآية ١٣"),
      },
      {
        id: "children-prayer",
        title: "التشجيع على الصلاة",
        paragraph: "ساعد الأبناء على تعلّم الصلاة والمحافظة عليها بالتشجيع. وذكّرهم أن الطريق إلى العادات الطيبة يحتاج إلى صبر واستمرار.",
        evidence: verse(31, 17, "سورة لقمان، الآية ١٧"),
      },
      {
        id: "children-humility",
        title: "التواضع وحسن الصوت",
        paragraph: "يتعلم الأبناء من البيت كيف يتحدثون باحترام، وكيف يتواضعون للناس. والهدوء في الكلام خلق جميل يخفف الخلاف ويقرب القلوب.",
        evidence: verse(31, 19, "سورة لقمان، الآية ١٩"),
      },
    ],
  },
  {
    id: "parents",
    title: "بر الوالدين",
    description: "تذكير بالإحسان إلى الوالدين والرفق بهما والدعاء لهما.",
    points: [
      {
        id: "parents-kindness",
        title: "الإحسان في القول والعمل",
        paragraph: "اجعل حديثك مع والديك لطيفًا، واستمع إليهما باهتمام، وقدّم ما تستطيع من العون. ويظهر البر في المعاملة اليومية وفي حفظ كرامتهما.",
        evidence: verse(17, 23, "سورة الإسراء، الآية ٢٣"),
      },
      {
        id: "parents-prayer",
        title: "الدعاء لهما بالرحمة",
        paragraph: "لا تنس والديك من دعائك، واسأل الله أن يرحمهما كما اعتنيا بك صغيرًا. والدعاء باب خير يبقى حاضرًا في حياة الإنسان.",
        evidence: verse(17, 24, "سورة الإسراء، الآية ٢٤"),
      },
      {
        id: "parents-gratitude",
        title: "تذكّر الفضل",
        paragraph: "تذكّر ما بذله الوالدان من رعاية وتعب، واشكر الله على نعمة وجودهما. والامتنان يدفع إلى حسن الصحبة والرفق بهما.",
        evidence: verse(31, 14, "سورة لقمان، الآية ١٤"),
      },
      {
        id: "parents-gentleness",
        title: "الرفق عند الاختلاف",
        paragraph: "حتى لو اختلفت مع والديك في أمر كبير، يبقى الإحسان إليهما في الصحبة والمعاملة بالمعروف، دون أن تطيعهما فيما يخالف أمر الله.",
        evidence: verse(31, 15, "سورة لقمان، الآية ١٥"),
      },
    ],
  },
];
