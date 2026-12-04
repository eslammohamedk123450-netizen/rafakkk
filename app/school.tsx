import { SectionBrowser } from "@/components/section-browser";

export default function SchoolScreen() {
  return (
    <SectionBrowser
      sections={[]}
      title="المدرسة الدينية"
      subtitle="مجالات التعلم الديني الأساسية: العبادات والقلب والمعاملات والصحة والجنائز والعلم، من القرآن وصحيح البخاري."
      footer="دروس أولية من القرآن والسنة، وللأحكام التفصيلية اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
