import { SectionBrowser } from "@/components/section-browser";
import { MUSTALAH_SECTIONS } from "@/lib/content/mustalah-sections";

export default function MustalahScreen() {
  return (
    <SectionBrowser
      sections={MUSTALAH_SECTIONS}
      title="علوم الحديث"
      subtitle="الصحيح والحسن والضعيف والجرح والتعديل وكتب الحديث، من مصدر مسمى."
      footer="للفتوى في أي مسألة خاصة: اسأل عالمًا أو دار الإفتاء المصرية"
    />
  );
}
