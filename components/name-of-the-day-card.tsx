import { fs } from "@/lib/typography";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSulyTheme } from "@/components/suly-ui";
import { asmaTopicId, getNameOfTheDay } from "@/lib/asma-of-day";
import { ASMA_NAMES_EN } from "@/lib/content/en/asma-names";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";

// بطاقة «اسم الله اليوم» في الشاشة الرئيسية: تفتح درس الاسم في قسم الأسماء الحسنى.
export function NameOfTheDayCard({ dateKey }: { dateKey: string }) {
  const router = useRouter();
  const { colors } = useSulyTheme();
  const { lang, t } = useLanguage();
  const item = getNameOfTheDay(dateKey);
  const en = ASMA_NAMES_EN[item.num];
  const title = lang === "en" && en ? en.translit : item.name;
  const reflection = lang === "en" && en ? en.reflection : item.reflection;
  return (
    <Pressable
      onPress={() => router.push({ pathname: "/asma", params: { section: "asma", topic: asmaTopicId(item.num) } } as never)}
      accessibilityRole="button"
      accessibilityLabel={`${t("home.nameOfDay")}: ${title}`}
      style={{ borderRadius: 16, borderWidth: 1, borderColor: colors.gold + "66", backgroundColor: colors.card, flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12, gap: 10 }}
    >
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10, flex: 1 }}>
        <MaterialCommunityIcons name="star-crescent" size={22} color={colors.gold} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ color: colors.gold, fontSize: fs(11), fontWeight: "700", textAlign: startAlign() }}>{t("home.nameOfDay")}</Text>
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(20), textAlign: startAlign() }}>{title}</Text>
          <Text numberOfLines={2} style={{ color: colors.muted, fontSize: fs(12), lineHeight: fs(18), textAlign: startAlign() }}>{reflection}</Text>
        </View>
      </View>
      <MaterialCommunityIcons name="chevron-left" size={22} color={colors.gold} />
    </Pressable>
  );
}
