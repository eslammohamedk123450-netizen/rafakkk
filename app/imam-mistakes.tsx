import { SectionBrowser } from "@/components/section-browser";
import { IMAM_MISTAKES_SECTIONS } from "@/lib/content/imam-mistakes-data";

export default function ImamMistakesScreen() {
  return (
    <SectionBrowser
      sections={IMAM_MISTAKES_SECTIONS}
      title="ماذا تفعل لو كنت إمامًا؟"
      subtitle="أحكام سهو الإمام وأخطائه في الصلاة، وما يفعله المأموم: سجود السهو، والزيادة والنقص والشك، وتنبيه المأمومين، والفتح على الإمام."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا تثق بعلمه"
    />
  );
}
