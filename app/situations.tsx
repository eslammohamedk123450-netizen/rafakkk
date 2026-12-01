import { SectionBrowser } from "@/components/section-browser";
import { SITUATIONS_SECTIONS } from "@/lib/content/situations-data";

export default function SituationsScreen() {
  return (
    <SectionBrowser
      sections={SITUATIONS_SECTIONS}
      title="أذكار ودعاء المواقف"
      subtitle="أذكار وأدعية لمواقف اليوم، نصها من حصن المسلم وأدلتها من الأحاديث الصحيحة."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء. وهي ليست بديلًا عن الطبيب"
    />
  );
}
