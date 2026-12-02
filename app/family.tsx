import { SectionBrowser } from "@/components/section-browser";
import { FAMILY_SECTIONS } from "@/lib/content/family-data";

export default function FamilyScreen() {
  return (
    <SectionBrowser
      sections={FAMILY_SECTIONS}
      title="الأسرة والمجتمع"
      subtitle="إرشادات من القرآن الكريم والسنة لبناء المودة والرحمة وحسن المعاملة في البيت ومع الناس."
      topActions={[
        { label: "حفظ اللسان", hint: "الصدق والغيبة والنميمة والتوبة منها في قسم مخصص", route: "/tongue", icon: "chat-alert-outline" },
      ]}
    />
  );
}
