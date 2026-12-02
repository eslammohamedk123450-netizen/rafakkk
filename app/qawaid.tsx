import { SectionBrowser } from "@/components/section-browser";
import { QAWAID_SECTIONS } from "@/lib/content/qawaid-sections";

export default function QawaidScreen() {
  return (
    <SectionBrowser
      sections={QAWAID_SECTIONS}
      title="القواعد الفقهية والأصول الميسرة"
      subtitle="القواعد الكبرى التي يُبنى عليها الفقه: معناها ودليلها من القرآن والسنة وأمثلتها من الحياة اليومية."
      footer="هذا شرح عام وليس فتوى في حالتك. لكل شخص ظروفه، فارجع إلى دار الإفتاء المصرية أو إلى عالم مؤهل"
    />
  );
}
