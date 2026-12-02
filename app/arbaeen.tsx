import { SectionBrowser } from "@/components/section-browser";
import { ArbaeenHadithCard } from "@/components/arbaeen-hadith-card";
import { ARBAEEN_SECTIONS } from "@/lib/content/arbaeen-sections";

export default function ArbaeenScreen() {
  return (
    <SectionBrowser
      sections={ARBAEEN_SECTIONS}
      renderTopicHeader={(topic) => <ArbaeenHadithCard topicId={topic.id} />}
      title="الأربعون النووية بشرح مبسط"
      subtitle="اثنان وأربعون حديثًا، لكل حديث درس في ثلاثة فصول: معنى الحديث، وما يُستفاد منه، وكيف تطبّقه في يومك. نص الحديث في مكتبة الحديث."
      footer="شرح عام للتعلم، وإن أشكل عليك شيء فاسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
