import { SectionBrowser } from "@/components/section-browser";
import { MUASARA_SECTIONS } from "@/lib/content/muasara-sections";

export default function MuasaraScreen() {
  return (
    <SectionBrowser
      sections={MUASARA_SECTIONS}
      title="قضايا وفتاوى معاصرة"
      subtitle="أحكام العملات الرقمية والبنوك والتأمين والعمل أونلاين وغيرها من قضايا الحياة اليومية من فتاوى دار الإفتاء المصرية."
      footer="هذا شرح عام وليس فتوى في حالتك. لكل شخص ظروفه، فارجع إلى دار الإفتاء المصرية أو إلى عالم مؤهل"
    />
  );
}
