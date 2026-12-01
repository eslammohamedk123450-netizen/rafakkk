import { SectionBrowser } from "@/components/section-browser";
import { SCHOOL_SECTIONS } from "@/lib/content/school-sections";

export default function SchoolScreen() {
  return (
    <SectionBrowser
      sections={SCHOOL_SECTIONS}
      title="المدرسة الدينية"
      subtitle="مجالات التعلم الديني الأساسية: العبادات والقلب والمعاملات والصحة والجنائز والعلم، من القرآن وصحيح البخاري."
      footer="دروس أولية من القرآن والسنة، وللأحكام التفصيلية اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
