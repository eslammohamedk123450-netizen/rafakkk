import { SectionBrowser } from "@/components/section-browser";
import { YOUTH_SECTIONS } from "@/lib/content/youth-sections";

export default function YouthScreen() {
  return (
    <SectionBrowser
      sections={YOUTH_SECTIONS}
      title="أسئلة الشباب بأدب"
      subtitle="أسئلة تعرض بأمانة ثم تجاب بأدب، من مصادر مسماة."
      footer="للفتوى في أي مسألة خاصة: اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
