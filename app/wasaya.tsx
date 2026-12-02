import { pick } from "@/lib/i18n/localize";
import { SectionBrowser } from "@/components/section-browser";
import { WASAYA_SECTIONS } from "@/lib/content/wasaya-sections";

export default function WasayaScreen() {
  return (
    <SectionBrowser
      sections={WASAYA_SECTIONS}
      title={pick("وصايا القرآن", "The Qur'an's counsels")}
      subtitle={pick("وصايا لقمان وسور الأنعام والإسراء والحجرات وصفات عباد الرحمن ووصايا النبي صلى الله عليه وسلم، من آيات القرآن وتفسير ابن كثير.", "The counsels of Luqman, of Surat al-An'am, al-Isra and al-Hujurat, the qualities of the servants of the Most Merciful, and the counsels of the Prophet, peace be upon him, from the verses of the Qur'an and Ibn Kathir's tafsir.")}
      footer={pick("إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء", "General guidance for learning. For particular cases, ask a scholar or Dar al-Ifta.")}
    />
  );
}
