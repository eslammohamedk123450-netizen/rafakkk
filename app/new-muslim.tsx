import { SectionBrowser, type SectionEn } from "@/components/section-browser";
import { NEW_MUSLIM_SECTIONS } from "@/lib/content/new-muslim-sections";
import { EN } from "@/lib/content/en/new-muslim-data";
import { pick } from "@/lib/i18n/localize";

const SECTION_EN: SectionEn = {
  "new-muslim": {
    title: "The New Muslim",
    description: "First steps in Islam: the meaning and utterance of the two testimonies, wudu and prayer, the five pillars, purity and fasting, family and learning, shy questions, common mistakes and seeking a fatwa.",
  },
};

export default function NewMuslimScreen() {
  return (
    <SectionBrowser
      sections={NEW_MUSLIM_SECTIONS}
      en={EN}
      sectionEn={SECTION_EN}
      title={pick("المسلم الجديد", "The New Muslim")}
      subtitle={pick("أول خطوات في الإسلام: دروس مرتبة كطريق من الشهادة إلى الاستقامة، من مصادر مسماة.", "First steps in Islam: lessons arranged as a path from the testimony of faith to steadfastness, from named sources.")}
      footer={pick("مادة تعليمية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية", "Educational material from named sources. For religious questions, ask a scholar or Dar al-Ifta al-Misriyyah.")}
    />
  );
}
