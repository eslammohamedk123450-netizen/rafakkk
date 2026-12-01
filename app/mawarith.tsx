import { SectionBrowser } from "@/components/section-browser";
import { MAWARITH_SECTIONS } from "@/lib/content/mawarith-sections";

export default function MawarithScreen() {
  return (
    <SectionBrowser
      sections={MAWARITH_SECTIONS}
      title="شرح المواريث"
      subtitle="شرح أحكام الميراث من فتاوى دار الإفتاء المصرية والآيات والأحاديث، مع ذكر الخلاف بين العلماء بأسمائهم."
      footer="هذا شرح عام وليس حاسبة ولا فتوى في حالتك. لكل أسرة ظروفها، فارجع إلى دار الإفتاء المصرية أو إلى عالم مؤهل"
    />
  );
}
