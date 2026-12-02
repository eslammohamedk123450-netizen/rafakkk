import { SectionBrowser } from "@/components/section-browser";
import { SIGNS_SECTIONS } from "@/lib/content/signs-sections";

export default function SignsScreen() {
  return (
    <SectionBrowser
      sections={SIGNS_SECTIONS}
      title="علامات الساعة"
      subtitle="العلامات الصغرى والكبرى مرتبة من الأقرب إلى الأبعد، من أحاديث صحيح البخاري وصحيح مسلم."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
