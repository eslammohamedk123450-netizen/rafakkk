import { SectionBrowser } from "@/components/section-browser";
import { RAMADAN_SECTIONS } from "@/lib/content/ramadan-sections";

export default function RamadanScreen() {
  return (
    <SectionBrowser
      sections={RAMADAN_SECTIONS}
      title="رمضان والصيام والأعياد"
      subtitle="الصيام والقيام وليلة القدر والاعتكاف وزكاة الفطر والعيدين والأضحية وصيام التطوع، من فتاوى دار الإفتاء المصرية والآيات والأحاديث."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
