import { SectionBrowser } from "@/components/section-browser";
import { ARKAN_SECTIONS } from "@/lib/content/arkan-sections";

export default function ArkanScreen() {
  return (
    <SectionBrowser
      sections={ARKAN_SECTIONS}
      title="أركان الإيمان والعقيدة"
      subtitle="الأركان الستة والتوحيد والملائكة والكتب والرسل واليوم الآخر والقدر والغيب وأسئلة الأطفال، من القرآن وصحيحي البخاري ومسلم."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
