import { SectionBrowser } from "@/components/section-browser";
import { WASAYA_SECTIONS } from "@/lib/content/wasaya-sections";

export default function WasayaScreen() {
  return (
    <SectionBrowser
      sections={WASAYA_SECTIONS}
      title="وصايا القرآن"
      subtitle="وصايا لقمان وسور الأنعام والإسراء والحجرات وصفات عباد الرحمن ووصايا النبي صلى الله عليه وسلم، من آيات القرآن وتفسير ابن كثير."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
