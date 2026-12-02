import { SectionBrowser, type SectionEn } from "@/components/section-browser";
import { HEART_SECTIONS } from "@/lib/content/heart-sections";
import { EN } from "@/lib/content/en/heart-data";
import { pick } from "@/lib/i18n/localize";

const SECTION_EN: SectionEn = {
  heart: {
    title: "Character of the Heart",
    description: "Fear, hope, contentment, patience, certainty and other works of the heart, from the fatwas and articles of Egypt's Dar al-Ifta.",
  },
};

export default function HeartScreen() {
  return (
    <SectionBrowser
      sections={HEART_SECTIONS}
      en={EN}
      sectionEn={SECTION_EN}
      title={pick("أخلاق القلوب", "Character of the Heart")}
      subtitle={pick("الخوف والرجاء والرضا والصبر وسائر أعمال القلوب، من فتاوى دار الإفتاء المصرية ومقالاتها.", "Fear, hope, contentment, patience and other works of the heart, from the fatwas and articles of Egypt's Dar al-Ifta.")}
      footer={pick("إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء", "General guidance for learning. For personal cases, ask a scholar or Dar al-Ifta")}
    />
  );
}
