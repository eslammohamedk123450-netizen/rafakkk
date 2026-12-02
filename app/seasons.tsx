import { SectionBrowser } from "@/components/section-browser";
import { SEASONS_SECTIONS } from "@/lib/content/seasons-sections";

export default function SeasonsScreen() {
  return (
    <SectionBrowser
      sections={SEASONS_SECTIONS}
      title="شهور الهجرة ومواسم الطاعة"
      subtitle="فضل الأشهر والأيام والليالي المباركة على مدار السنة، من صحيح البخاري ومسلم وتفسير ابن كثير."
      footer="هذا شرح عام وليس فتوى في حالتك، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
