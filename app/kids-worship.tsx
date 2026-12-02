import { SectionBrowser } from "@/components/section-browser";
import { KIDS_WORSHIP_SECTIONS } from "@/lib/content/kids-worship-sections";

export default function KidsWorshipScreen() {
  return (
    <SectionBrowser
      sections={KIDS_WORSHIP_SECTIONS}
      title="عبادات الأطفال"
      subtitle="نتعلم الصلاة والصيام والذكر: الوضوء خطوة خطوة، والصلاة، والصيام التدريجي، والأذكار، وآداب المسجد، والدعاء، وحفظ قصار السور، بلغة مبسطة للطفل من فتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
