import { SectionBrowser } from "@/components/section-browser";
import { SIYAM_SECTIONS } from "@/lib/content/siyam-data";

export default function SiyamScreen() {
  return (
    <SectionBrowser
      sections={SIYAM_SECTIONS}
      title="الصيام وشهر رمضان"
      subtitle="آيات الصيام وأحكامه وفضل رمضان وليلة القدر، من القرآن وتفسير ابن كثير"
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
