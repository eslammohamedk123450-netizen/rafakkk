import { SectionBrowser } from "@/components/section-browser";
import { TAHARA_SECTIONS } from "@/lib/content/tahara-sections";

export default function TaharaScreen() {
  return (
    <SectionBrowser
      sections={TAHARA_SECTIONS}
      title="الطهارة والصلاة"
      subtitle="الوضوء والغسل والتيمم خطوة بخطوة برسومات توضيحية، من الآيات والأحاديث الصحيحة."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
