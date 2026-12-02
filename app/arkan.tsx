import { SectionBrowser, type SectionEn } from "@/components/section-browser";
import { ARKAN_SECTIONS } from "@/lib/content/arkan-sections";
import { EN } from "@/lib/content/en/arkan-data";
import { pick } from "@/lib/i18n/localize";

const SECTION_EN: SectionEn = {
  "arkan-usul-sec": {
    title: "The Six Pillars and Tawhid",
    description: "The hadith of Gabriel and the six pillars, then tawhid, the angels, the books and the messengers, each lesson in clear chapters from the Quran and the two Sahih collections.",
  },
  "arkan-ghaybiyyat-sec": {
    title: "The Last Day, Divine Decree, the Unseen and Children's Questions",
    description: "Belief in the Last Day, divine decree and the unseen, and simple answers to children's common questions.",
  },
};

export default function ArkanScreen() {
  return (
    <SectionBrowser
      sections={ARKAN_SECTIONS}
      en={EN}
      sectionEn={SECTION_EN}
      title={pick("أركان الإيمان والعقيدة", "Pillars of Faith and Creed")}
      subtitle={pick("الأركان الستة والتوحيد والملائكة والكتب والرسل واليوم الآخر والقدر والغيب وأسئلة الأطفال، من القرآن وصحيحي البخاري ومسلم.", "The six pillars, tawhid, angels, books, messengers, the Last Day, divine decree, the unseen and children's questions, from the Quran and the Sahih collections of al-Bukhari and Muslim.")}
      footer={pick("إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية", "General guidance for learning. For personal cases, ask a scholar or Dar al-Ifta al-Misriyyah.")}
    />
  );
}
