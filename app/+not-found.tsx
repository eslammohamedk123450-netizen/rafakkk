import { fs } from "@/lib/typography";
import { router } from "expo-router";
import { Text } from "react-native";
import { AppScreen, ScreenHeading, SulyButton, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { startAlign } from "@/lib/i18n";

export default function NotFoundScreen() {
  const { colors } = useSulyTheme();
  return (
    <AppScreen>
      <ScreenHeading title="الصفحة غير موجودة" subtitle="ربما تغيّر الرابط أو لم يعد متاحًا" />
      <SulyCard style={{ padding: 16, gap: 12 }}>
        <Text style={{ color: colors.muted, fontSize: fs(14), lineHeight: fs(24), textAlign: startAlign() }}>
          لم نجد الصفحة التي تبحث عنها. ارجع إلى الرئيسية وأكمل من هناك.
        </Text>
        <SulyButton title="العودة إلى الرئيسية" onPress={() => router.replace("/")} />
      </SulyCard>
    </AppScreen>
  );
}
