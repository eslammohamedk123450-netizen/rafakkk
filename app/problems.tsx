import { SectionBrowser } from "@/components/section-browser";

export default function ProblemsScreen() {
  return (
    <SectionBrowser
      sections={[]}
      title="مشكلتك"
      subtitle="اختر مشكلتك، يظهر لك الجواب كما ورد برقم الفتوى وتاريخها."
      footer="إرشادات عامة للتعلم، وفي حالتك الخاصة اسأل عالمًا"
    />
  );
}
