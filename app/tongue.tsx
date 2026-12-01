import { SectionBrowser } from "@/components/section-browser";
import { TONGUE_SECTIONS } from "@/lib/content/tongue-sections";

export default function TongueScreen() {
  return (
    <SectionBrowser
      sections={TONGUE_SECTIONS}
      title="حفظ اللسان"
      subtitle="الصدق والكذب والإصلاح بين الناس والغيبة والنميمة، من الآيات والأحاديث وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
