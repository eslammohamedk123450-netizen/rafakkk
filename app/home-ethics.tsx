import { SectionBrowser } from "@/components/section-browser";
import { HOME_ETHICS_SECTIONS } from "@/lib/content/home-ethics-sections";

export default function HomeEthicsScreen() {
  return (
    <SectionBrowser
      sections={HOME_ETHICS_SECTIONS}
      title="بيت الأخلاق والمودة"
      subtitle="الرفق والسلام والمصافحة والتعاون والكرم وضبط الغضب، من الآيات والأحاديث ومقالات وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
