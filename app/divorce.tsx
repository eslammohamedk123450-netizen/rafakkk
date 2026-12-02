import { SectionBrowser } from "@/components/section-browser";
import { DIVORCE_SECTIONS } from "@/lib/content/divorce-sections";

export default function DivorceScreen() {
  return (
    <SectionBrowser
      sections={DIVORCE_SECTIONS}
      title="الطلاق والخلع والعدة وحقوق المطلقة"
      subtitle="الطلاق وشروطه، والطلاق البدعي، والخلع، والعدة وأنواعها، والنفقة والسكنى، والحضانة، والرجعة، وحقوق المطلقة، والخطبة بعد العدة، من الآيات وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
