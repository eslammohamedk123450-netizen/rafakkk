import { SectionBrowser } from "@/components/section-browser";
import { FAMILY_SECTIONS } from "@/lib/content/family-data";
import { pick } from "@/lib/i18n/localize";
import { FAMILY_SECTION_EN } from "@/lib/content/en/sections-meta";

export default function FamilyScreen() {
  return (
    <SectionBrowser
      sections={FAMILY_SECTIONS}
      sectionEn={FAMILY_SECTION_EN}
      title={pick("الأسرة والمجتمع", "Family and Community")}
      subtitle={pick("إرشادات من القرآن الكريم والسنة لبناء المودة والرحمة وحسن المعاملة في البيت ومع الناس.", "Guidance from the Quran and Sunnah for building affection, mercy and good treatment at home and with people.")}
      topActions={[
        { label: pick("حفظ اللسان", "Guarding the Tongue"), hint: pick("الصدق والغيبة والنميمة والتوبة منها في قسم مخصص", "Honesty, backbiting, gossip and repenting from them, in a dedicated section"), route: "/tongue", icon: "chat-alert-outline" },
        { label: pick("حق الجار", "The Neighbor's Right"), hint: pick("حقوق الجار وتحريم الاعتداء عليه في قسم التعامل مع الناس", "The neighbor's rights and the prohibition of harming him, in the Dealing with People section"), route: "/people?section=people&topic=jar", icon: "home-city-outline" },
        { label: pick("التنمر والسخرية", "Bullying and Mockery"), hint: pick("حرمة التنمر والسخرية والاستهزاء في قسم التعامل مع الناس", "The prohibition of bullying, mockery and ridicule, in the Dealing with People section"), route: "/people?section=people&topic=bullying", icon: "emoticon-neutral-outline" },
        { label: pick("صلة الأرحام", "Keeping Family Ties"), hint: pick("صلة الأرحام دون غضب الوالدين في قسم بر الوالدين", "Keeping family ties without angering one's parents, in the Honoring Parents section"), route: "/family?section=parents&topic=p-rahim-ghadab", icon: "account-heart-outline" },
        { label: pick("عقوق الوالدين", "Disobedience to Parents"), hint: pick("ضابط العقوق والتحذير منه في قسم بر الوالدين", "What counts as disobedience and the warning against it, in the Honoring Parents section"), route: "/family?section=parents&topic=warning", icon: "alert-circle-outline" },
        { label: pick("البر بعد الوفاة", "Kindness After Their Death"), hint: pick("بر الوالدين بعد وفاتهما في قسم بر الوالدين", "Honoring one's parents after they have died, in the Honoring Parents section"), route: "/family?section=parents&topic=after", icon: "candle" },
      ]}
    />
  );
}
