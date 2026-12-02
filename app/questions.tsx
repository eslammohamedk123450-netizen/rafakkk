import { SectionBrowser } from "@/components/section-browser";
import { QUESTIONS_SECTIONS } from "@/lib/content/questions-sections";

export default function QuestionsScreen() {
  return (
    <SectionBrowser
      sections={QUESTIONS_SECTIONS}
      title="أسئلة يسألها غير المسلمين"
      subtitle="أجوبة هادئة ومحترمة عن أكثر الأسئلة تكرارًا حول الإسلام، من القرآن والسنة وتفسير ابن كثير وفتاوى دار الإفتاء المصرية."
      footer="هذا شرح عام وليس فتوى في حالتك، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
