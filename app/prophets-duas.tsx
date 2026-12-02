import { SectionBrowser } from "@/components/section-browser";
import { PROPHETS_DUAS_SECTIONS } from "@/lib/content/prophets-duas-sections";

export default function ProphetsDuasScreen() {
  return (
    <SectionBrowser
      sections={PROPHETS_DUAS_SECTIONS}
      title="دعاء الأنبياء"
      subtitle="أدعية الأنبياء وأدعية «ربنا» في القرآن، مع معناها من تفسير ابن كثير."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
