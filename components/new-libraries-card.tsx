import { fs } from "@/lib/typography";
// بطاقة المكتبات الجديدة التي وصلت كحزم محتوى (لا تظهر إن لم توجد مكتبة فعّالة).
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SulyCard, useSulyTheme } from "@/components/suly-ui";
import { localDateKey } from "@/lib/app-store";
import { useNewLibraries } from "@/lib/content-packs/loader";
import { startAlign, t } from "@/lib/i18n";

export function NewLibrariesCard() {
  const { colors } = useSulyTheme();
  const router = useRouter();
  const libraries = useNewLibraries(localDateKey(new Date()));
  if (libraries.length === 0) return null;
  return (
    <SulyCard>
      <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(16), textAlign: startAlign() }}>{t("packs.newLibraries")}</Text>
      {libraries.map((lib) => (
        <Pressable key={lib.id} accessibilityRole="button" onPress={() => router.push({ pathname: "/library", params: { id: lib.id } } as never)} style={{ minHeight: 48, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <MaterialCommunityIcons name="chevron-left" size={22} color={colors.gold} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{lib.title}</Text>
            {lib.subtitle ? <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{lib.subtitle}</Text> : null}
          </View>
        </Pressable>
      ))}
    </SulyCard>
  );
}
