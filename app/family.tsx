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
        { label: "حق الجار", hint: "حقوق الجار وتحريم الاعتداء عليه في قسم التعامل مع الناس", route: "/people?section=people&topic=jar", icon: "home-city-outline" },
        { label: "التنمر والسخرية", hint: "حرمة التنمر والسخرية والاستهزاء في قسم التعامل مع الناس", route: "/people?section=people&topic=bullying", icon: "emoticon-neutral-outline" },
        { label: "صلة الأرحام", hint: "صلة الأرحام دون غضب الوالدين في قسم بر الوالدين", route: "/family?section=parents&topic=p-rahim-ghadab", icon: "account-heart-outline" },
        { label: "عقوق الوالدين", hint: "ضابط العقوق والتحذير منه في قسم بر الوالدين", route: "/family?section=parents&topic=warning", icon: "alert-circle-outline" },
        { label: "البر بعد الوفاة", hint: "بر الوالدين بعد وفاتهما في قسم بر الوالدين", route: "/family?section=parents&topic=after", icon: "candle" },
      ]}
    />
  );
}
