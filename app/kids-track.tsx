import { useLocalSearchParams } from "expo-router";
import { SectionBrowser } from "@/components/section-browser";
import { KIDS_STORIES_SECTIONS } from "@/lib/content/kids-stories-sections";
import { KIDS_TRACK_DUA_SECTIONS, KIDS_TRACK_MANNERS_SECTIONS } from "@/lib/content/kids-track-sections";
import { useLanguage } from "@/lib/i18n";

// مسار الأطفال: ثلاثة تبويبات (الأدعية، الآداب، القصص). المحتوى عربي، والعناوين من t().
type Tab = "duas" | "manners" | "stories";

export default function KidsTrackScreen() {
  const { t } = useLanguage();
  const params = useLocalSearchParams<{ tab?: string; section?: string }>();
  // رابط عميق من البحث أو درس اليوم يحمل section فقط: نختار التبويب الذي يحويه.
  const tab: Tab = params.tab === "manners" || params.tab === "stories" || params.tab === "duas" ? params.tab : KIDS_TRACK_MANNERS_SECTIONS.some((x) => x.id === params.section) ? "manners" : "duas";
  const sections = tab === "manners" ? KIDS_TRACK_MANNERS_SECTIONS : tab === "stories" ? KIDS_STORIES_SECTIONS : KIDS_TRACK_DUA_SECTIONS;
  const all: { id: Tab; label: string; icon: "hands-pray" | "heart-outline" | "book-heart-outline" }[] = [
    { id: "duas", label: t("kidstrack.tab.duas"), icon: "hands-pray" },
    { id: "manners", label: t("kidstrack.tab.manners"), icon: "heart-outline" },
    { id: "stories", label: t("kidstrack.tab.stories"), icon: "book-heart-outline" },
  ];
  return (
    <SectionBrowser
      key={tab}
      sections={sections}
      packId={tab === "manners" ? "kids-track-manners" : tab === "stories" ? "kids-stories" : "kids-track-duas"}
      title={t("kidstrack.title")}
      subtitle={t(`kidstrack.sub.${tab}` as "kidstrack.sub.duas")}
      footer="للفتوى في أي مسألة خاصة: اسأل عالمًا أو دار الإفتاء المصرية"
      topActions={all.filter((x) => x.id !== tab).map((x) => ({ label: x.label, hint: t("kidstrack.switch"), route: `/kids-track?tab=${x.id}`, icon: x.icon, replace: true }))}
    />
  );
}
