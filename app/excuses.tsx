import { SectionBrowser } from "@/components/section-browser";
import { EXCUSES_SECTIONS } from "@/lib/content/excuses-sections";

export default function ExcusesScreen() {
  return (
    <SectionBrowser
      sections={EXCUSES_SECTIONS}
      title="أحكام الأعذار"
      subtitle="الحيض والنفاس والاستحاضة وأحكام الصيام والقراءة والإفرازات والدم العائد بعد الطهر ودواء منع الحيض، من الآيات والأحاديث وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
