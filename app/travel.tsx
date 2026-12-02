import { pick } from "@/lib/i18n/localize";
import { SectionBrowser } from "@/components/section-browser";
import { TRAVEL_SECTIONS } from "@/lib/content/travel-sections";

export default function TravelScreen() {
  return (
    <SectionBrowser
      sections={TRAVEL_SECTIONS}
      title={pick("أحكام السفر والغربة", "Rulings on travel and living abroad")}
      subtitle={pick("صلاة المسافر وصيامه والجمعة والزكاة والأضحية والإقامة في بلد غريب وآداب الغربة، من القرآن والصحيحين وفتاوى دار الإفتاء المصرية.", "The traveller's prayer and fasting, Jumu'ah, zakat, the udhiyah, living in a foreign country and the etiquette of being away from home, from the Qur'an, the two Sahihs and fatwas of Dar al-Ifta al-Misriyyah.")}
      footer={pick("إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية", "General guidance for learning. For particular cases, ask a scholar or Dar al-Ifta al-Misriyyah.")}
    />
  );
}
