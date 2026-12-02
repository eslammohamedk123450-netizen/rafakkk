import { SectionBrowser } from "@/components/section-browser";
import { SCIENTISTS_SECTIONS } from "@/lib/content/scientists-sections";

export default function ScientistsScreen() {
  return (
    <SectionBrowser
      sections={SCIENTISTS_SECTIONS}
      title="العلماء المسلمون"
      subtitle="محاضرات في فصول عن علماء المسلمين وما تركوه من علم نافع، من مصادر مسماة."
      footer="مادة تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
