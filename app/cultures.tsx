import { SectionBrowser } from "@/components/section-browser";
import { CULTURES_SECTIONS } from "@/lib/content/cultures-sections";

export default function CulturesScreen() {
  return (
    <SectionBrowser
      sections={CULTURES_SECTIONS}
      title="الثقافات والحضارات"
      subtitle="مراكز العلم في الحضارات، وعلماء الأمم ودروس منهم، ومقارنات بين الثقافات، من ابن خلدون وابن أبي أصيبعة."
      footer="مقارنات تاريخية من مصادر مسماة، وفي المسائل الدينية والصحية اسأل عالمًا أو طبيبًا"
    />
  );
}
