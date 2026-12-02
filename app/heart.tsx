import { SectionBrowser } from "@/components/section-browser";
import { HEART_SECTIONS } from "@/lib/content/heart-sections";

export default function HeartScreen() {
  return (
    <SectionBrowser
      sections={HEART_SECTIONS}
      title="أخلاق القلوب"
      subtitle="الخوف والرجاء والرضا والصبر وسائر أعمال القلوب، من فتاوى دار الإفتاء المصرية ومقالاتها."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
