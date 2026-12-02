import { pick } from "@/lib/i18n/localize";
import { SectionBrowser } from "@/components/section-browser";
import { TECH_SECTIONS } from "@/lib/content/tech-sections";

export default function TechScreen() {
  return (
    <SectionBrowser
      sections={TECH_SECTIONS}
      title={pick("الإسلام والتقنية ووسائل التواصل", "Islam, technology and social media")}
      subtitle={pick("كيف يعيش بيت المسلم على الإنترنت: اللسان والخصوصية والصور والألعاب والمحتوى والأخبار والوقت والتعامل مع الغرباء والربح، من القرآن والصحيحين وفتاوى دار الإفتاء المصرية.", "How a Muslim household lives online: the tongue, privacy, images, games, content, news, time, dealing with strangers and earning, from the Qur'an, the two Sahihs and fatwas of Dar al-Ifta al-Misriyyah.")}
      footer={pick("إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية", "General guidance for learning. For particular cases, ask a scholar or Dar al-Ifta al-Misriyyah.")}
    />
  );
}
