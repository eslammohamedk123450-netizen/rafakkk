import { SectionBrowser } from "@/components/section-browser";
import { SEERAH_SECTIONS } from "@/lib/content/seerah-sections";

export default function SeerahScreen() {
  return (
    <SectionBrowser
      sections={SEERAH_SECTIONS}
      title="السيرة النبوية"
      subtitle="سيرة النبي صلى الله عليه وسلم من المولد إلى الوفاة، دروس مقسمة إلى فصول من مصادر مسماة."
      footer="دروس تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
