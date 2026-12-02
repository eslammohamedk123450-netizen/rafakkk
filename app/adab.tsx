import { SectionBrowser } from "@/components/section-browser";
import { ADAB_SECTIONS } from "@/lib/content/adab-sections";
import { pick } from "@/lib/i18n/localize";
import { ADAB_SECTION_EN } from "@/lib/content/en/sections-meta";

export default function AdabScreen() {
  return (
    <SectionBrowser
      sections={ADAB_SECTIONS}
      sectionEn={ADAB_SECTION_EN}
      title={pick("الآداب", "Etiquette")}
      subtitle={pick("آداب الطعام والشراب والنوم والسلام والبيت والمسجد والسفر وعيادة المريض، من القرآن وصحيحي البخاري ومسلم.", "Etiquette of food and drink, sleep, greeting, the home, the mosque, travel and visiting the sick, from the Quran and the two Sahihs of al-Bukhari and Muslim.")}
      footer={pick("إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء", "General guidance for learning. For individual cases, ask a scholar or Dar al-Ifta.")}
      topActions={[
        { label: pick("حق الجار", "The Neighbor's Right"), hint: pick("حقوق الجار وتحريم الاعتداء عليه في قسم التعامل مع الناس", "The neighbor's rights and the prohibition of harming him, in the Dealing with People section"), route: "/people?section=people&topic=jar", icon: "home-city-outline" },
      ]}
    />
  );
}
