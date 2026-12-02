import { SectionBrowser } from "@/components/section-browser";
import { NEW_MUSLIM_SECTIONS } from "@/lib/content/new-muslim-sections";

export default function NewMuslimScreen() {
  return (
    <SectionBrowser
      sections={NEW_MUSLIM_SECTIONS}
      title="المسلم الجديد"
      subtitle="أول خطوات في الإسلام: دروس مرتبة كطريق من الشهادة إلى الاستفتاء، من مصادر مسماة."
      footer="مادة تعليمية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
