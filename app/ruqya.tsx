import { SectionBrowser } from "@/components/section-browser";
import { RUQYA_SECTIONS } from "@/lib/content/ruqya-sections";

export default function RuqyaScreen() {
  return (
    <SectionBrowser
      sections={RUQYA_SECTIONS}
      title="الرقية الشرعية"
      subtitle="نصوص القرآن والسنة الثابتة في الرقية والتحصين، مع فتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء. والرقية لا تغني عن الطبيب"
    />
  );
}
