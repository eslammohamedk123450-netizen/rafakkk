import { SectionBrowser } from "@/components/section-browser";
import { AFTERLIFE_SECTIONS } from "@/lib/content/afterlife-sections";

export default function AfterlifeScreen() {
  return (
    <SectionBrowser
      sections={AFTERLIFE_SECTIONS}
      title="الجنائز والآخرة وأحوال القلب"
      subtitle="أحكام الجنائز والموت والقبر والآخرة والتوبة والتوكل والشكر والإخلاص والذكر، من فتاوى دار الإفتاء المصرية وتفسير ابن كثير والأحاديث الصحيحة."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
