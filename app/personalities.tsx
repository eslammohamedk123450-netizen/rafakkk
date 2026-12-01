import { SectionBrowser } from "@/components/section-browser";
import { PERSONALITIES_SECTIONS } from "@/lib/content/personalities-sections";

export default function PersonalitiesScreen() {
  return (
    <SectionBrowser
      sections={PERSONALITIES_SECTIONS}
      title="سير الأعلام والشخصيات"
      subtitle="سير الخلفاء الراشدين وكبار الصحابة وأعلام الدولتين الأموية والعباسية والأئمة، دروس مقسمة إلى فصول من مصادر مسماة."
      footer="دروس تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
