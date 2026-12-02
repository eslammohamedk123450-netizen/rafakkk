import { SectionBrowser } from "@/components/section-browser";
import { AIMAN_SECTIONS } from "@/lib/content/aiman-sections";

export default function AimanScreen() {
  return (
    <SectionBrowser
      sections={AIMAN_SECTIONS}
      title="الأيمان والنذور وكفارة اليمين"
      subtitle="أحكام اليمين وأنواعها وكفارتها والنذر والوفاء به من فتاوى دار الإفتاء المصرية والآيات والأحاديث."
      footer="هذا شرح عام وليس فتوى في حالتك. لكل شخص ظروفه، فارجع إلى دار الإفتاء المصرية أو إلى عالم مؤهل"
    />
  );
}
