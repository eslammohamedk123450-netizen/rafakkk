import { SectionBrowser } from "@/components/section-browser";
import { ZAKAT_SECTIONS } from "@/lib/content/zakat-sections";
import { pick } from "@/lib/i18n/localize";
import { ZAKAT_SECTION_EN } from "@/lib/content/en/sections-meta";

export default function ZakatScreen() {
  return (
    <SectionBrowser
      sections={ZAKAT_SECTIONS}
      sectionEn={ZAKAT_SECTION_EN}
      title={pick("دليل الزكاة", "Zakat Guide")}
      subtitle={pick("على من تجب الزكاة وشروطها وزكاة الزروع ومصارفها، مع الآيات والأحاديث.", "Who must pay zakat, its conditions, zakat on crops and who receives it, with verses and hadiths.")}
      footer={pick("إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية", "General guidance for learning. For individual cases, ask a scholar or Egypt's Dar al-Ifta.")}
      topActions={[
        { label: pick("حاسبة الزكاة", "Zakat Calculator"), hint: pick("قدّر زكاة مالك بخطوات بسيطة", "Estimate the zakat on your wealth in a few simple steps"), route: "/zakat-calculator" },
        { label: pick("النصاب والمقدار", "Nisab and rate"), hint: pick("من دروس المدرسة الدينية: ٨٥ جرامًا من الذهب عيار ٢١", "From the religious school lessons: 85 grams of 21-karat gold"), route: "/school?section=sch-money&topic=zakat-nisab", icon: "scale-balance" },
        { label: pick("زكاة عروض التجارة", "Zakat on trade goods"), hint: pick("شروطها وحكمها", "Its conditions and ruling"), route: "/school?section=sch-money&topic=zakat-trade", icon: "store-outline" },
        { label: pick("زكاة الحلي والذهب", "Zakat on jewelry and gold"), hint: pick("الزينة والادخار", "Adornment and savings"), route: "/school?section=sch-money&topic=zakat-gold", icon: "ring" },
        { label: pick("زكاة المال الذي أقرضته", "Zakat on money you lent"), hint: pick("في المدرسة الدينية", "In the religious school"), route: "/school?section=sch-money&topic=zakat-lender", icon: "bank-outline" },
        { label: pick("هل الدين يمنع الزكاة؟", "Does debt prevent zakat?"), hint: pick("ما قالته فتاوى مسماة", "What named fatwas have said"), route: "/school?section=sch-money&topic=zakat-debt-views", icon: "scale-balance" },
      ]}
    />
  );
}
