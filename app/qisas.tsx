import { SectionBrowser } from "@/components/section-browser";
import { QISAS_SECTIONS } from "@/lib/content/qisas-data";

export default function QisasScreen() {
  return (
    <SectionBrowser
      sections={QISAS_SECTIONS}
      title="قصص الأنبياء في فصول"
      subtitle="قصص الأنبياء من آيات القرآن وتفسير ابن كثير، في فصول"
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
