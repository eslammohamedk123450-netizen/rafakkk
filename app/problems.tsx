import { SectionBrowser } from "@/components/section-browser";
import { PROBLEMS_SECTIONS } from "@/lib/content/problems-sections";

export default function ProblemsScreen() {
  return (
    <SectionBrowser
      sections={PROBLEMS_SECTIONS}
      title="مشكلتك"
      subtitle="اختر مشكلتك، يظهر لك الجواب كما ورد برقم الفتوى وتاريخها."
      footer="إرشادات عامة للتعلم، وفي حالتك الخاصة اسأل عالمًا"
    />
  );
}
