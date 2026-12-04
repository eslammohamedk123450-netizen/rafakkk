import { SectionBrowser } from "@/components/section-browser";

export default function HealthScreen() {
  return (
    <SectionBrowser
      sections={[]}
      title="الصحة والإسعافات"
      subtitle="خطوات الإسعافات الأولية للحروق والغصة والغرق ونوبة الصرع وإصابات الرأس والجروح، من صفحات وزارة الصحة الرسمية."
      footer="خطوات أولية للتعلم من مصادر رسمية، وليست بديلًا عن الطبيب أو الإسعاف"
    />
  );
}
