import { SectionBrowser } from "@/components/section-browser";
import { PROPHETS_DUAS_SECTIONS } from "@/lib/content/prophets-duas-sections";

export default function ProphetsDuasScreen() {
  return (
    <SectionBrowser
      sections={PROPHETS_DUAS_SECTIONS}
      title="دعاء الأنبياء"
      subtitle="أدعية آدم ونوح وإبراهيم وموسى ويونس وأيوب وزكريا وسليمان ويوسف وعيسى ومحمد عليهم السلام، من آيات القرآن وتفسير ابن كثير."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
