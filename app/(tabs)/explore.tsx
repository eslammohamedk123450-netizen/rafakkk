import { Linking, Platform, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useAppStore } from "@/lib/app-store";

type ExploreItem = {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  route?: Href;
  action?: "mosques";
  comingSoon?: boolean;
};

const items: ExploreItem[] = [
  { title: "وردي اليوم", subtitle: "خطة القراءة ومتابعة التقدم", icon: "book-clock-outline", route: "/(tabs)/quran" },
  { title: "أوقات الصلاة", subtitle: "المواقيت المحسوبة لموقعك", icon: "clock-time-four-outline", route: "/(tabs)/prayer" },
  { title: "اتجاه القبلة", subtitle: "زاوية القبلة من الشمال الحقيقي", icon: "compass-outline", route: "/qibla" },
  { title: "التقويم الهجري", subtitle: "التاريخ الهجري اليوم", icon: "calendar-month-outline", route: "/hijri-calendar" },
  { title: "شرح الصلاة", subtitle: "دليل مختصر لخطوات الصلاة", icon: "human-handsup", route: "/prayer-guide" },
  { title: "المساجد القريبة", subtitle: "افتح البحث عن المساجد حول موقعك", icon: "mosque", action: "mosques" },
  { title: "أذكار المسلم", subtitle: "أذكار الصباح والمساء والأدعية", icon: "hands-pray", route: "/(tabs)/adhkar" },
  { title: "القرآن الكريم", subtitle: "افتح المصحف وتابع آخر صفحة", icon: "book-open-page-variant", route: "/quran-reader" },
  { title: "إذاعة القرآن", subtitle: "استمع إلى إذاعة القاهرة والسعودية", icon: "radio", route: "/audio" },
  { title: "القصص الإسلامية", subtitle: "قصص قرآنية مختصرة مع مراجع الآيات", icon: "book-heart-outline", route: "/islamic-stories" },
  { title: "الأسرة", subtitle: "حسن العشرة وتربية الأبناء وبر الوالدين", icon: "account-group-outline", route: "/family" },
  { title: "الأحاديث", subtitle: "أربعون حديثًا موثقًا حسب الموضوع", icon: "book-open-variant", route: "/hadith" },
  { title: "إنجازاتي", subtitle: "راجع تقدمك وسجلاتك", icon: "chart-box-outline", route: "/(tabs)/achievements" },
];

export default function ExploreScreen() {
  const router = useRouter();
  const { store } = useAppStore();
  const { colors } = useSulyTheme();

  const openItem = async (item: ExploreItem) => {
    if (item.comingSoon) return;
    if (item.route) { router.push(item.route); return; }
    if (item.action === "mosques") {
      if (!store.location) { router.push("/settings"); return; }
      const query = encodeURIComponent(`mosques near ${store.location.latitude},${store.location.longitude}`);
      try { await Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`); }
      catch { /* Keep the current screen if Maps is unavailable. */ }
    }
  };

  return (
    <AppScreen>
      <ScreenHeading title="استكشاف" subtitle="كل خدمات رفيقك في مكان واحد" />
      <SulyCard style={{ backgroundColor: colors.card }}>
        <Text style={{ color: colors.text, fontSize: 16, fontWeight: "700", textAlign: "right" }}>ابدأ من المكان الذي تحتاجه</Text>
        <Text style={{ color: colors.muted, lineHeight: 21, textAlign: "right" }}>الخدمات المتاحة تفتح أقسام التطبيق مباشرة، والميزات التي لم تكتمل موضّح أنها قيد الإعداد.</Text>
      </SulyCard>
      <View style={{ flexDirection: "row-reverse", flexWrap: "wrap", gap: 10 }}>
        {items.map((item) => (
          <Pressable
            key={item.title}
            disabled={!!item.comingSoon}
            onPress={() => void openItem(item)}
            accessibilityRole={item.comingSoon ? "text" : "button"}
            style={({ pressed }) => ({
              width: "48%",
              minHeight: 126,
              flexGrow: 1,
              borderRadius: 19,
              borderWidth: 1,
              borderColor: item.comingSoon ? colors.border : colors.gold + "66",
              backgroundColor: colors.surface,
              padding: 13,
              justifyContent: "space-between",
              opacity: item.comingSoon ? 0.62 : pressed ? 0.75 : 1,
            })}
          >
            <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
              <MaterialCommunityIcons name={item.icon} size={23} color={colors.gold} />
            </View>
            <View style={{ alignItems: "flex-end", gap: 4 }}>
              <Text style={{ color: colors.text, fontSize: 14, fontWeight: "800", textAlign: "right" }}>{item.title}</Text>
              <Text style={{ color: colors.muted, fontSize: 11, lineHeight: 17, textAlign: "right" }}>{item.comingSoon ? "قريبًا" : item.title === "اتجاه القبلة" && Platform.OS === "web" ? "على الهاتف فقط، البوصلة مش متاحة في المتصفح" : item.subtitle}</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </AppScreen>
  );
}
