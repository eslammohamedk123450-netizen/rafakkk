import { SectionBrowser } from "@/components/section-browser";
import { RELIGIONS_SECTIONS } from "@/lib/content/religions-sections";

export default function ReligionsScreen() {
  return (
    <SectionBrowser
      sections={RELIGIONS_SECTIONS}
      title="الأديان والملل"
      subtitle="تعريفات ثقافية محايدة قصيرة للأديان والملل من مصادر مسماة: تفسير ابن كثير وفهرست ابن النديم وملل الشهرستاني."
      footer="تعريفات ثقافية من مصادر مسماة، وليست دعوة ولا نقدًا، وفي المسائل الدينية اسأل عالمًا"
    />
  );
}
