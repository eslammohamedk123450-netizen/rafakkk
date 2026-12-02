import { SectionBrowser } from "@/components/section-browser";
import { NEWBORN_SECTIONS } from "@/lib/content/newborn-sections";

export default function NewbornScreen() {
  return (
    <SectionBrowser
      sections={NEWBORN_SECTIONS}
      title="أحكام المولود"
      subtitle="ما يشرع عند الولادة من الأذان والتحنيك والتسمية والعقيقة والختان والرضاعة وغيرها، من فتاوى دار الإفتاء المصرية والآيات والأحاديث."
      footer="للتوسع في حقوق الطفل وتربيته راجع قسم رعاية الطفل. إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء. والمعلومة الصحية ليست بديلًا عن الطبيب"
    />
  );
}
