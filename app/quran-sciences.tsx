import { SectionBrowser } from "@/components/section-browser";
import { QURAN_SCIENCES_SECTIONS } from "@/lib/content/quran-sciences-sections";

export default function QuranSciencesScreen() {
  return (
    <SectionBrowser
      sections={QURAN_SCIENCES_SECTIONS}
      title="علوم القرآن والتجويد"
      subtitle="نزول القرآن وجمعه والمكي والمدني وأسباب النزول وأحكام التجويد وآداب التلاوة، من كتب العلماء ومن صحيح البخاري ومسلم."
      footer="دروس عامة للتعلم، وللتوسع في أي مسألة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
