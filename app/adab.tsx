import { SectionBrowser } from "@/components/section-browser";
import { ADAB_SECTIONS } from "@/lib/content/adab-sections";

export default function AdabScreen() {
  return (
    <SectionBrowser
      sections={ADAB_SECTIONS}
      title="الآداب"
      subtitle="آداب الطعام والشراب والنوم والسلام والبيت والمسجد والسفر وعيادة المريض، من القرآن وصحيحي البخاري ومسلم."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
      topActions={[
        { label: "حق الجار", hint: "حقوق الجار وتحريم الاعتداء عليه في قسم التعامل مع الناس", route: "/people?section=people&topic=jar", icon: "home-city-outline" },
      ]}
    />
  );
}
