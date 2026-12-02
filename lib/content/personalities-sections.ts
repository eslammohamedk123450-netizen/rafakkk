import type { FamilySection } from "./family-data";
import { RASHIDUN_TOPICS, IMAMS_TOPICS, MOTHERS_TOPICS, SAHABA_TOPICS, DAWLATAYN_TOPICS } from "./personalities-data";

export const PERSONALITIES_SECTIONS: FamilySection[] = [
  {
    id: "rashidun",
    title: "الخلفاء الراشدون",
    description: "سير أبي بكر وعمر وعثمان وعلي رضي الله عنهم: الخلافة والفتوح وجمع القرآن وبناء الدولة، دروس مقسمة إلى فصول من كتب التاريخ والسير.",
    topics: RASHIDUN_TOPICS,
  },
  {
    id: "imams",
    title: "الأئمة الأربعة",
    description: "سير الأئمة الأربعة: أبي حنيفة ومالك والشافعي وأحمد رحمهم الله، نشأتهم وطلبهم العلم ومصنفاتهم وما ابتلوا به، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: IMAMS_TOPICS,
  },
  {
    id: "mothers",
    title: "أمهات المؤمنين وبيت النبوة",
    description: "سير خديجة وعائشة وأم سلمة أمهات المؤمنين وفاطمة الزهراء وأسماء ذات النطاقين رضي الله عنهن: الإيمان الأول والهجرة والعلم والصبر، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: MOTHERS_TOPICS,
  },
  {
    id: "sahaba",
    title: "كبار الصحابة",
    description: "سير حمزة وبلال وخالد وأبي هريرة وسلمان ومصعب رضي الله عنهم: إسلامهم وصبرهم وجهادهم وروايتهم، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: SAHABA_TOPICS,
  },
  {
    id: "dawlatayn",
    title: "رجال الدولتين الأموية والعباسية",
    description: "سير معاوية وعبد الملك بن مروان وعمر بن عبد العزيز وأبي جعفر المنصور وهارون الرشيد والمأمون: الحكم والعلم والغزو والعبادة، دروس مقسمة إلى فصول من كتب التراجم.",
    topics: DAWLATAYN_TOPICS,
  },
];
