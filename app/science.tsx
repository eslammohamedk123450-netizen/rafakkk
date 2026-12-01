import { SectionBrowser } from "@/components/section-browser";
import { SCIENCE_SECTIONS } from "@/lib/content/science-sections";

export default function ScienceScreen() {
  return (
    <SectionBrowser
      sections={SCIENCE_SECTIONS}
      title="العلوم"
      subtitle="أقسام العلوم الشرعية والعقلية والكونية، بتعريفاتها من مقدمة ابن خلدون وأدلتها من القرآن والسنة."
      footer="تعريفات تاريخية للتعلم، وفي الأمور الدينية والصحية اسأل عالمًا أو طبيبًا"
    />
  );
}
