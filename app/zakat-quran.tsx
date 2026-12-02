import { pick } from "@/lib/i18n/localize";
import { SectionBrowser } from "@/components/section-browser";
import { ZAKATQ_SECTIONS } from "@/lib/content/zakat-quran-data";

export default function ZakatQuranScreen() {
  return (
    <SectionBrowser
      sections={ZAKATQ_SECTIONS}
      title={pick("الزكاة وتزكية المال", "Zakat and purifying wealth")}
      subtitle={pick("آيات الإنفاق والزكاة والصدقة وتزكية المال، من القرآن", "Verses on spending, zakat, charity and purifying wealth, from the Qur'an")}
      footer={pick("إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء", "General guidance for learning. For particular cases, ask a scholar or Dar al-Ifta.")}
    />
  );
}
