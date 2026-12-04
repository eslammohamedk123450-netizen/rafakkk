import { SectionBrowser } from "@/components/section-browser";
import { HEALTH_SECTIONS } from "@/lib/content/health-sections";

export default function HealthScreen() {
  return (
    <SectionBrowser
      sections={HEALTH_SECTIONS}
      title="الصحة والإسعافات"
      subtitle="خطوات الإسعافات الأولية للحروق والغصة والغرق ونوبة الصرع وإصابات الرأس والجروح، من صفحات وزارة الصحة الرسمية."
      footer="خطوات أولية للتعلم من مصادر رسمية، وليست بديلًا عن الطبيب أو الإسعاف"
    />
  );
}
