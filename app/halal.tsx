import { SectionBrowser } from "@/components/section-browser";
import { HALAL_SECTIONS } from "@/lib/content/halal-sections";

export default function HalalScreen() {
  return (
    <SectionBrowser
      sections={HALAL_SECTIONS}
      title="الحلال والحرام في الطعام واللباس"
      subtitle="الذكاة وشروطها والتسمية، وما يؤكل وما لا يؤكل من الحيوان، والحيوانات البحرية، والأطعمة المصنعة والجيلاتين، واللحوم المستوردة ولحوم أهل الكتاب، والخمر والمخدرات والتدخين، واللباس والزينة والذهب والحرير والعطور، من الآيات والأحاديث وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
