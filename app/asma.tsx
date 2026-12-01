import { SectionBrowser } from "@/components/section-browser";
import { ASMA_SECTIONS } from "@/lib/content/asma-sections";

export default function AsmaScreen() {
  return (
    <SectionBrowser
      sections={ASMA_SECTIONS}
      title="أسماء الله الحسنى"
      subtitle="معنى كل اسم مع دليله من القرآن والسنة."
      footer="إرشادات عامة للتعلم، وفي مسائل العقيدة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
