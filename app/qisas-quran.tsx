import { SectionBrowser } from "@/components/section-browser";
import { QQ_SECTIONS } from "@/lib/content/qisas-quran-data";

export default function QisasQuranScreen() {
  return (
    <SectionBrowser
      sections={QQ_SECTIONS}
      title="قصص القرآن من غير الأنبياء"
      subtitle="قصص ليست للأنبياء: صاحب الجنتين وأصحاب الفيل وغيرهم"
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
