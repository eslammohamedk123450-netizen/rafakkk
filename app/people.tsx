import { SectionBrowser } from "@/components/section-browser";
import { PEOPLE_SECTIONS } from "@/lib/content/people-sections";

export default function PeopleScreen() {
  return (
    <SectionBrowser
      sections={PEOPLE_SECTIONS}
      title="التعامل مع الناس وحل المشكلات"
      subtitle="مواقف يومية مع الناس: الديون والحسد والخصام وسوء الظن والأمانة والعهد، من الآيات والأحاديث وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
    />
  );
}
