import { fs } from "@/lib/typography";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SulyCard, useSulyTheme } from "@/components/suly-ui";
import { useAppStore } from "@/lib/app-store";
import { getArbaeenHadith } from "@/lib/content/arbaeen-hadith";
import { formatHadithNumber, formatHadithReference } from "@/lib/content/hadith-data";
import { startAlign, rowDir, t } from "@/lib/i18n";

// بطاقة نص الحديث أعلى درس الأربعين، مع الحفظ في المفضلة نفسها التي تستعملها مكتبة الحديث (المفتاح "حديث-" + المعرّف).
export function ArbaeenHadithCard({ topicId }: { topicId: string }) {
  const { colors } = useSulyTheme();
  const { store, updateStore } = useAppStore();
  const hadith = getArbaeenHadith(topicId);
  if (!hadith) return null;
  const key = "حديث-" + hadith.id;
  const saved = store.favorites.includes(key);
  const toggle = () => updateStore((current) => ({
    ...current,
    favorites: current.favorites.includes(key) ? current.favorites.filter((value) => value !== key) : [...current.favorites, key],
  }));
  return (
    <SulyCard style={{ gap: 12 }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}>
        <Text style={{ color: colors.gold, fontSize: fs(13), fontWeight: "900", textAlign: startAlign() }}>
          {t("arbaeen.hadithTitle", { n: formatHadithNumber(hadith.nawawi ?? 0) })}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved ? t("arbaeen.unsaveA11y") : t("arbaeen.saveA11y")}
          onPress={toggle}
          hitSlop={8}
          style={{ padding: 5 }}
        >
          <MaterialCommunityIcons name={saved ? "heart" : "heart-outline"} size={23} color={saved ? colors.gold : colors.muted} />
        </Pressable>
      </View>
      <Text selectable style={{ color: colors.text, fontSize: fs(20), lineHeight: fs(38), textAlign: startAlign(), fontFamily: "Amiri" }}>{hadith.text}</Text>
      <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{t("arbaeen.narrator", { name: hadith.narrator })}</Text>
      <Text style={{ color: colors.gold, fontSize: fs(12), fontWeight: "800", textAlign: startAlign() }}>{formatHadithReference(hadith)}</Text>
    </SulyCard>
  );
}
