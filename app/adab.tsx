import { SectionBrowser } from "@/components/section-browser";
import { ADAB_SECTIONS } from "@/lib/content/adab-sections";

export default function AdabScreen() {
  return (
    <SectionBrowser
      sections={ADAB_SECTIONS}
      title="الآداب"
      subtitle="آداب الطعام والشراب والنوم والسلام والبيت والمسجد والسفر وعيادة المريض والجار، من القرآن وصحيحي البخاري ومسلم."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
