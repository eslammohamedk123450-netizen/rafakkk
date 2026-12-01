import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { listPacks } from "@/lib/library/registry";

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
function toArabicDigits(value: number): string {
  return String(value).replace(/[0-9]/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

export default function LibraryIndexScreen() {
  const router = useRouter();
  const { colors } = useSulyTheme();
  const packs = listPacks();

  return (
    <AppScreen floatingBackOnPress={null}>
      <ScreenHeading title="المكتبة" subtitle="كتب الأحاديث والبحث فيها" showBack />
      <View style={{ gap: 12 }}>
        {packs.map((pack) => (
          <Pressable key={pack.id} onPress={() => router.push(`/library/${pack.id}`)}>
            <SulyCard style={{ backgroundColor: colors.surface }}>
              <Text style={{ color: colors.text, fontSize: 18, fontWeight: "800", textAlign: "right" }}>{pack.title}</Text>
              <Text style={{ color: colors.muted, fontSize: 13, textAlign: "right" }}>{pack.author}</Text>
              <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "700", textAlign: "right" }}>
                عدد المداخل: {toArabicDigits(pack.entries.length)}
              </Text>
            </SulyCard>
          </Pressable>
        ))}
      </View>
    </AppScreen>
  );
}
