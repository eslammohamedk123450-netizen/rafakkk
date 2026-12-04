import { SectionBrowser } from "@/components/section-browser";
import { HAJJ_SECTIONS } from "@/lib/content/hajj-sections";

export default function HajjScreen() {
  return (
    <SectionBrowser
      sections={HAJJ_SECTIONS}
      title="الحج والعمرة والمناسك"
      subtitle="خطوات الحج والعمرة والإحرام والطواف والسعي وعرفة والرمي والهدي، والفدية وأحكام المرأة ومشكلات شائعة، من فتاوى دار الإفتاء المصرية والآيات والأحاديث."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
