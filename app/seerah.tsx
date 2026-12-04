import { SectionBrowser, type SectionEn } from "@/components/section-browser";
import { SEERAH_SECTIONS } from "@/lib/content/seerah-sections";
import { EN as EN_MAKKI } from "@/lib/content/en/seerah-data";
import { EN as EN_MADANI } from "@/lib/content/en/seerah-madani-data";
import { pick } from "@/lib/i18n/localize";

const EN = { ...EN_MAKKI, ...EN_MADANI };

const SECTION_EN: SectionEn = {
  "seerah-makki": {
    title: "The Makkan Period",
    description: "The life of the Prophet, peace be upon him, from his birth to just before the Hijra: his upbringing and guardianship, the first revelation and the call in Makkah, in lessons divided into chapters from the books of Sira.",
  },
  "seerah-madani": {
    title: "The Madinan Period",
    description: "The life of the Prophet, peace be upon him, from the Hijra to his death: building Madinah, the great battles, al-Hudaybiyyah and the conquest of Makkah, the Farewell Pilgrimage, his family, the delegations and his letters to the kings, in lessons divided into chapters from the books of Sira.",
  },
};

export default function SeerahScreen() {
  return (
    <SectionBrowser
      sections={SEERAH_SECTIONS}
      en={EN}
      sectionEn={SECTION_EN}
      title={pick("السيرة النبوية", "The Prophet's Biography")}
      subtitle={pick("سيرة النبي صلى الله عليه وسلم من المولد إلى الوفاة، دروس مقسمة إلى فصول من مصادر مسماة.", "The life of the Prophet, peace be upon him, from birth to death, in lessons divided into chapters from named sources.")}
      footer={pick("دروس تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية", "Historical lessons from named sources. For religious questions, ask a scholar or Dar al-Ifta al-Misriyyah.")}
      topActions={[
        { label: pick("خط السيرة الزمني", "Seerah timeline"), hint: pick("أحداث السيرة من المولد إلى الوفاة بتواريخ هجرية تقريبية", "Seerah events from birth to death with approximate Hijri dates"), route: "/seerah-timeline", icon: "timeline-clock-outline" },
        { label: pick("خريطة السيرة", "Seerah map"), hint: pick("مسار الهجرة والغزوات الكبرى على رسم تقريبي، وكل محطة بنصها من الدرس", "The route of the Hijra and the major expeditions on an approximate sketch, each stop with its text from the lesson"), route: "/seerah-map", icon: "map-marker-path" },
      ]}
    />
  );
}
