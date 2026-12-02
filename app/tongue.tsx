import { pick } from "@/lib/i18n/localize";
import { SectionBrowser } from "@/components/section-browser";
import { TONGUE_SECTIONS } from "@/lib/content/tongue-sections";

export default function TongueScreen() {
  return (
    <SectionBrowser
      sections={TONGUE_SECTIONS}
      title={pick("حفظ اللسان", "Guarding the tongue")}
      subtitle={pick("الصدق والكذب والإصلاح بين الناس والغيبة والنميمة، من الآيات والأحاديث وفتاوى دار الإفتاء المصرية.", "Truthfulness and lying, reconciling between people, backbiting and tale-bearing, from verses, hadiths and fatwas of Dar al-Ifta al-Misriyyah.")}
      footer={pick("إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء", "General guidance for learning. For particular cases, ask a scholar or Dar al-Ifta.")}
    />
  );
}
