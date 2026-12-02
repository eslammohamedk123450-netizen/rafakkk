import { SectionBrowser } from "@/components/section-browser";
import { ZAKATQ_SECTIONS } from "@/lib/content/zakat-quran-data";

export default function ZakatQuranScreen() {
  return (
    <SectionBrowser
      sections={ZAKATQ_SECTIONS}
      title="الزكاة وتزكية المال"
      subtitle="آيات الإنفاق والزكاة والصدقة وتزكية المال، من القرآن"
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
