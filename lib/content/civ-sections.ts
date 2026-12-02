import type { FamilySection } from "./family-data";
import { CIV_GREEKS_TOPICS } from "./civ-greeks-data";
import { CIV_ROMANS_TOPICS } from "./civ-romans-data";
import { CIV_PERSIANS_TOPICS } from "./civ-persians-data";
import { CIV_TRANSLATION_TOPICS } from "./civ-translation-data";
import { CIV_EGYPT_TOPICS } from "./civ-egypt-data";
import { CIV_HIMYAR_TOPICS } from "./civ-himyar-data";
import { CIV_BABYLON_TOPICS } from "./civ-babylon-data";
import { CIV_PHOENICIA_TOPICS } from "./civ-phoenicia-data";
import { CIV_SABA_TOPICS } from "./civ-saba-data";
import { CIV_INDIA_TOPICS } from "./civ-india-data";

// كل حضارة أو دولة قسم، وكل قسم فيه محاضرتها مقسّمة إلى فصول.
export const CIV_SECTIONS: FamilySection[] = [
  {
    id: "civ-greeks",
    title: "اليونان",
    description: "من الإسكندر المقدوني إلى دولة البطالسة، وانتقال الملك إلى الروم.",
    topics: CIV_GREEKS_TOPICS,
  },
  {
    id: "civ-romans",
    title: "الروم",
    description: "من أغسطس قيصر إلى هرقل، وصراع الروم والفرس، وظهور العرب.",
    topics: CIV_ROMANS_TOPICS,
  },
  {
    id: "civ-persians",
    title: "الفرس",
    description: "من أردشير مؤسس الدولة الساسانية إلى أنوشروان وأبرويز، وسقوط ملكهم أمام العرب.",
    topics: CIV_PERSIANS_TOPICS,
  },
  {
    id: "civ-translation",
    title: "حركة الترجمة",
    description: "كيف انتقلت علوم اليونان والفرس والسريان إلى العربية: خالد بن يزيد والمأمون وبنو شاكر وحنين.",
    topics: CIV_TRANSLATION_TOPICS,
  },
  {
    id: "civ-egypt",
    title: "مصر القديمة",
    description: "مصر وأهلها الأوائل ويوسف والفيوم وفرعون موسى ودلوكة، كما رواها مؤرخو العرب.",
    topics: CIV_EGYPT_TOPICS,
  },
  {
    id: "civ-himyar",
    title: "اليمن وحمير",
    description: "ملوك حمير، وذو نواس وأصحاب الأخدود، والحبشة وأبرهة وعام الفيل، وسيف بن ذي يزن.",
    topics: CIV_HIMYAR_TOPICS,
  },
  {
    id: "civ-babylon",
    title: "بابل وآشور",
    description: "الكلدانيون وبابل العظيمة، والنمرود وبختنصر، ودانيال ونينوى، وعلم النجوم، كما رواها مؤرخو العرب.",
    topics: CIV_BABYLON_TOPICS,
  },
  {
    id: "civ-phoenicia",
    title: "الفينيقيون",
    description: "محاضرة تاريخية في مدن الساحل الكنعاني: صور وصيدا، من التسمية الأولى إلى الحصار الكبير.",
    topics: CIV_PHOENICIA_TOPICS,
  },
  {
    id: "civ-saba",
    title: "مملكة سبأ",
    description: "محاضرة تاريخية في مملكة سبأ: بلاد الجنتين، سد مأرب، بلقيس، وسيل العرم.",
    topics: CIV_SABA_TOPICS,
  },
  {
    id: "civ-india",
    title: "الهند والصين",
    description: "محاضرة تاريخية في الهند والصين: معدن الحكمة ومملكة الطاعة.",
    topics: CIV_INDIA_TOPICS,
  },
];
