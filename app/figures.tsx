import { SectionBrowser } from "@/components/section-browser";
import { FIGURES_SECTIONS } from "@/lib/content/figures-sections";

export default function FiguresScreen() {
  return (
    <SectionBrowser
      sections={FIGURES_SECTIONS}
      title="العلماء المسلمون"
      subtitle="محاضرات في فصول عن قادة المسلمين وأبطالهم، من مصادر مسماة."
      footer="مادة تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
