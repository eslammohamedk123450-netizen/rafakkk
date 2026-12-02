import { SectionBrowser } from "@/components/section-browser";
import { SURAH_INTROS_SECTIONS } from "@/lib/content/surah-intros-sections";

export default function SurahIntrosScreen() {
  return (
    <SectionBrowser
      sections={SURAH_INTROS_SECTIONS}
      title="تعريف بسور القرآن"
      subtitle="تعريف بكل سورة من سور القرآن المئة والأربع عشرة: نزولها مكية أو مدنية، وموضوعها من تفسير ابن كثير، وفضلها مما ثبت في الصحيحين."
      footer="دروس عامة للتعلم، وللتوسع في أي مسألة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
