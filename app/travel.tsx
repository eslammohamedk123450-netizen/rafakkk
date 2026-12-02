import { SectionBrowser } from "@/components/section-browser";
import { TRAVEL_SECTIONS } from "@/lib/content/travel-sections";

export default function TravelScreen() {
  return (
    <SectionBrowser
      sections={TRAVEL_SECTIONS}
      title="أحكام السفر والغربة"
      subtitle="صلاة المسافر وصيامه والجمعة والزكاة والأضحية والإقامة في بلد غريب وآداب الغربة، من القرآن والصحيحين وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
