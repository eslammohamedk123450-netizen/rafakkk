import { SectionBrowser } from "@/components/section-browser";
import { AKHIRA_SECTIONS } from "@/lib/content/akhira-sections";

export default function AkhiraScreen() {
  return (
    <SectionBrowser
      sections={AKHIRA_SECTIONS}
      title="رحلة الآخرة"
      subtitle="من البعث والحشر إلى الحساب والحوض والصراط والشفاعة والجنة والنار، من القرآن وصحيحي البخاري ومسلم."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
