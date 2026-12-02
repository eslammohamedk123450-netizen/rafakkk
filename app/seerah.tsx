import { SectionBrowser } from "@/components/section-browser";
import { SEERAH_SECTIONS } from "@/lib/content/seerah-sections";

export default function SeerahScreen() {
  return (
    <SectionBrowser
      sections={SEERAH_SECTIONS}
      title="السيرة النبوية"
      subtitle="سيرة النبي صلى الله عليه وسلم من المولد إلى الوفاة، دروس مقسمة إلى فصول من مصادر مسماة."
      footer="دروس تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية"
      topActions={[
        { label: "خط السيرة الزمني", hint: "أحداث السيرة من المولد إلى الوفاة بتواريخ هجرية تقريبية", route: "/seerah-timeline", icon: "timeline-clock-outline" },
        { label: "خريطة السيرة", hint: "مسار الهجرة والغزوات الكبرى على رسم تقريبي، وكل محطة بنصها من الدرس", route: "/seerah-map", icon: "map-marker-path" },
      ]}
    />
  );
}
