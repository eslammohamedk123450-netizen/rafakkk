import { SectionBrowser } from "@/components/section-browser";
import { STATES_SECTIONS } from "@/lib/content/states-sections";

export default function StatesScreen() {
  return (
    <SectionBrowser
      sections={STATES_SECTIONS}
      title="الدول الإسلامية عبر التاريخ"
      subtitle="دروس تاريخية مقسّمة إلى فصول عن الأمويين والعباسيين والفاطميين والسلاجقة والأيوبيين والمغول والعثمانيين والحروب الصليبية."
      footer="دروس تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا"
    />
  );
}
