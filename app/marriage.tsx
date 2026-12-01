import { SectionBrowser } from "@/components/section-browser";
import { MARRIAGE_SECTIONS } from "@/lib/content/marriage-sections";

export default function MarriageScreen() {
  return (
    <SectionBrowser
      sections={MARRIAGE_SECTIONS}
      title="الخطوبة والزواج"
      subtitle="اختيار شريك الحياة والخطوبة وكتب الكتاب والمهر، من الآيات والأحاديث وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
