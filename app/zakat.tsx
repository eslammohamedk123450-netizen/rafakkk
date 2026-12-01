import { SectionBrowser } from "@/components/section-browser";
import { ZAKAT_SECTIONS } from "@/lib/content/zakat-sections";

export default function ZakatScreen() {
  return (
    <SectionBrowser
      sections={ZAKAT_SECTIONS}
      title="دليل الزكاة"
      subtitle="على من تجب، والنصاب والمقدار، من فتاوى دار الإفتاء المصرية والآيات والأحاديث."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
      topActions={[
        { label: "حاسبة الزكاة", hint: "قدّر زكاة مالك بخطوات بسيطة", route: "/zakat-calculator" },
        { label: "النصاب والمقدار", hint: "من دروس المدرسة الدينية: ٨٥ جرامًا من الذهب عيار ٢١", route: "/school?section=sch-money&topic=zakat-nisab", icon: "scale-balance" },
        { label: "زكاة عروض التجارة", hint: "شروطها وحكمها", route: "/school?section=sch-money&topic=zakat-trade", icon: "store-outline" },
        { label: "زكاة الحلي والذهب", hint: "الزينة والادخار", route: "/school?section=sch-money&topic=zakat-gold", icon: "ring" },
        { label: "زكاة المال الذي أقرضته", hint: "في المدرسة الدينية", route: "/school?section=sch-money&topic=zakat-lender", icon: "bank-outline" },
        { label: "هل الدين يمنع الزكاة؟", hint: "ما قالته فتاوى مسماة", route: "/school?section=sch-money&topic=zakat-debt-views", icon: "scale-balance" },
      ]}
    />
  );
}
