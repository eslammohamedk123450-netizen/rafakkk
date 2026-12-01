import { SectionBrowser } from "@/components/section-browser";
import { CIV_SECTIONS } from "@/lib/content/civ-sections";

export default function CivilizationsScreen() {
  return (
    <SectionBrowser
      sections={CIV_SECTIONS}
      title="الدول والحضارات"
      subtitle="محاضرات تاريخية مقسّمة إلى فصول عن الأمم والدول، من مصادر مسماة."
      footer="مادة تاريخية للتعلم من مصادر مسماة"
    />
  );
}
