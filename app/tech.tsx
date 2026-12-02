import { SectionBrowser } from "@/components/section-browser";
import { TECH_SECTIONS } from "@/lib/content/tech-sections";

export default function TechScreen() {
  return (
    <SectionBrowser
      sections={TECH_SECTIONS}
      title="الإسلام والتقنية ووسائل التواصل"
      subtitle="كيف يعيش بيت المسلم على الإنترنت: اللسان والخصوصية والصور والألعاب والمحتوى والأخبار والوقت والتعامل مع الغرباء والربح، من القرآن والصحيحين وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
