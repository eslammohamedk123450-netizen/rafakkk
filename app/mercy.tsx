import { SectionBrowser } from "@/components/section-browser";
import { MERCY_SECTIONS } from "@/lib/content/mercy-sections";

export default function MercyScreen() {
  return (
    <SectionBrowser
      sections={MERCY_SECTIONS}
      title="الرحمة بالخلق"
      subtitle="الحيوان والبيئة والجار: الرفق بالحيوان والذبح الرحيم والماء والشجر وحماية البيئة والضعفاء والخادم والجار."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
