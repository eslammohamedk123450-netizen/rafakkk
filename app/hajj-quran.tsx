import { SectionBrowser } from "@/components/section-browser";
import { HAJJQ_SECTIONS } from "@/lib/content/hajj-quran-data";

export default function HajjQuranScreen() {
  return (
    <SectionBrowser
      sections={HAJJQ_SECTIONS}
      title="الحج والعمرة من القرآن"
      subtitle="بيت الله والمناسك والشعائر وحكمتها، من القرآن"
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
