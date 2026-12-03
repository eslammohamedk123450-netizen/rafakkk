import { SectionBrowser } from "@/components/section-browser";
import { PERSONALITIES_SECTIONS } from "@/lib/content/personalities-sections";
import { EN } from "@/lib/content/en/personalities-data";
import { PERSONALITIES_SECTION_EN } from "@/lib/content/en/sections-meta";
import { pick } from "@/lib/i18n/localize";

export default function PersonalitiesScreen() {
  return (
    <SectionBrowser
      sections={PERSONALITIES_SECTIONS}
      en={EN}
      sectionEn={PERSONALITIES_SECTION_EN}
      title={pick("سير الأعلام والشخصيات", "Biographies of Luminaries and Personalities")}
      subtitle={pick("سير الخلفاء الراشدين وكبار الصحابة وأعلام الدولتين الأموية والعباسية والأئمة، دروس مقسمة إلى فصول من مصادر مسماة.", "The lives of the Rightly Guided Caliphs, the greatest Companions, the luminaries of the Umayyad and Abbasid states and the imams, lessons divided into chapters from named sources.")}
      footer={pick("دروس تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية", "Historical lessons from named sources. For religious questions, ask a scholar or Dar al-Ifta al-Misriyyah.")}
    />
  );
}
