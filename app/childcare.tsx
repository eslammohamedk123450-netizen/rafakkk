import { SectionBrowser } from "@/components/section-browser";
import { CHILDCARE_SECTIONS } from "@/lib/content/childcare-sections";

export default function ChildcareScreen() {
  return (
    <SectionBrowser
      sections={CHILDCARE_SECTIONS}
      title="رعاية الطفل"
      subtitle="حقوق الطفل وأحكام المولود وتعليمه، من فتاوى دار الإفتاء المصرية والآيات والأحاديث."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء. والمعلومة الصحية ليست بديلًا عن الطبيب"
    />
  );
}
