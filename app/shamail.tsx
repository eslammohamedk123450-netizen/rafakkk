import { SectionBrowser } from "@/components/section-browser";
import { SHAMAIL_SECTIONS } from "@/lib/content/shamail-sections";

export default function ShamailScreen() {
  return (
    <SectionBrowser
      sections={SHAMAIL_SECTIONS}
      title="شمائل النبي ﷺ وأخلاقه"
      subtitle="كرمه وحلمه وتواضعه ووفاؤه ومعاملته لأهله وللأطفال، من صحيح البخاري ومسلم وجامع الترمذي."
      footer="هذا شرح عام وليس فتوى في حالتك، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
