import { pick } from "@/lib/i18n/localize";
import { SectionBrowser } from "@/components/section-browser";
import { YOUTH_SECTIONS } from "@/lib/content/youth-sections";

export default function YouthScreen() {
  return (
    <SectionBrowser
      sections={YOUTH_SECTIONS}
      title={pick("أسئلة الشباب بأدب", "Youth questions, asked with adab")}
      subtitle={pick("أسئلة تعرض بأمانة ثم تجاب بأدب، من مصادر مسماة.", "Questions are stated honestly, then answered with adab, from named sources.")}
      footer={pick("للفتوى في أي مسألة خاصة: اسأل عالمًا أو دار الإفتاء المصرية", "For a ruling on any personal matter, ask a scholar or Dar al-Ifta al-Misriyyah.")}
    />
  );
}
