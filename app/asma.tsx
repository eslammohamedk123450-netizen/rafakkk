import { useMemo } from "react";
import { SectionBrowser } from "@/components/section-browser";
import { ASMA_SECTIONS } from "@/lib/content/asma-sections";
import { EN } from "@/lib/content/en/asma-data";
import { localize } from "@/lib/i18n/localize";
import { useLanguage } from "@/lib/i18n";

export default function AsmaScreen() {
  const { lang } = useLanguage();
  const sections = useMemo(() => localize(ASMA_SECTIONS, { asma: {}, ...EN } as never), [lang]);
  return (
    <SectionBrowser
      sections={sections}
      title={lang === "en" ? "The Names of Allah" : "أسماء الله الحسنى"}
      subtitle={lang === "en" ? "The ninety-nine names, each with its meaning, evidence and a short reflection." : "الأسماء التسعة والتسعون، لكل اسم معناه ودليله وتأمل قصير."}
      footer={lang === "en" ? "General guidance for learning. For matters of belief, ask a scholar or Dar al-Ifta." : "إرشادات عامة للتعلم، وفي مسائل العقيدة اسأل عالمًا أو دار الإفتاء"}
    />
  );
}
