import { SectionBrowser } from "@/components/section-browser";
import { PRAYER_DETAIL_SECTIONS } from "@/lib/content/prayer-detail-sections";

export default function PrayerDetailScreen() {
  return (
    <SectionBrowser
      sections={PRAYER_DETAIL_SECTIONS}
      title="الصلاة تفصيليًا"
      subtitle="السهو والسفر والمرض والجمع والجماعة والجمعة والسنن وسجود التلاوة وأوقات الكراهة، من الآيات والأحاديث وفتاوى دار الإفتاء المصرية."
      footer="إرشادات عامة للتعلم، وفي الحالات الخاصة اسأل عالمًا أو دار الإفتاء"
      topActions={[
        {
          label: "ماذا تفعل لو كنت إمامًا؟",
          hint: "سهو الإمام وأخطاؤه في الصلاة، وما يفعله المأموم",
          route: "/imam-mistakes",
          icon: "account-voice",
        },
      ]}
    />
  );
}
