import { SectionBrowser } from "@/components/section-browser";
import { MODERN_MONEY_SECTIONS } from "@/lib/content/modern-money-sections";

export default function ModernMoneyScreen() {
  return (
    <SectionBrowser
      sections={MODERN_MONEY_SECTIONS}
      title="المال الحديث"
      subtitle="البنوك والشهادات والصناديق والتأمين والعمل والتجارة الإلكترونية، من فتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
