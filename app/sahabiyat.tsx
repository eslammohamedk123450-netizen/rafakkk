import { SectionBrowser } from "@/components/section-browser";
import { SAHABIYAT_SECTIONS } from "@/lib/content/sahabiyat-sections";

export default function SahabiyatScreen() {
  return (
    <SectionBrowser
      sections={SAHABIYAT_SECTIONS}
      title="الصحابيات"
      subtitle="سير نساء الصحابة رضي الله عنهن: أم عطية وأسماء بنت عميس وأم حرام وسمية وأم أيمن وأم سليم وغيرهن."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
