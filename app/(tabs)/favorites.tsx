import { fs } from "@/lib/typography";
import { HadithSharhButton } from "@/components/hadith-sharh";
import { activeHadiths } from "@/lib/content/hadith-active";
import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { AppScreen, ScreenHeading, SulyCard, SulyButton, useSulyTheme } from "@/components/suly-ui";
import { useAppStore } from "@/lib/app-store";
import { getContentEntries, type StoredContentRecord } from "@/lib/local-db";
import { HADITHS, formatHadithReference } from "@/lib/content/hadith-data";
import { ad } from "@/lib/arabic-digits";
import { rowDir, startAlign, t } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";
import { arbaeenLessonRoute } from "@/lib/content/arbaeen-hadith";

type FavoriteEntry = StoredContentRecord & { custom?: boolean };

export default function FavoritesScreen() {
  const router = useRouter();
  const { store, updateStore } = useAppStore();
  const { colors } = useSulyTheme();
  const [records, setRecords] = useState<StoredContentRecord[]>([]);

  useFocusEffect(useCallback(() => {
    let active = true;
    void getContentEntries().then((items) => { if (active) setRecords(items); }).catch((error) => console.warn("Unable to load favorites", error));
    return () => { active = false; };
  }, []));

  const custom: FavoriteEntry[] = store.customDhikr.map((item) => ({
    id: item.id,
    category: item.category,
    title: item.title,
    body: item.body,
    repetition: pick(`${ad(item.target)} مرة كهدف شخصي`, `${item.target} times as a personal goal`),
    sourceName: pick("نص مخصص من المستخدم", "Custom text from the user"),
    sourceReference: pick("لم تتم مراجعته كمصدر ديني", "Not reviewed as a religious source"),
    sourceUrl: "",
    authenticity: pick("مخصص", "Custom"),
    origin: "builtin" as const,
    custom: true,
  }));
  const entries = [...records, ...custom].filter((entry) => store.favorites.includes(entry.id));
  const hadithEntries = activeHadiths().filter((hadith) => store.favorites.includes("حديث-" + hadith.id));

  const removeFavorite = (id: string) => updateStore((current) => ({
    ...current,
    favorites: current.favorites.filter((value) => value !== id),
  }));

  return (
    <AppScreen floatingBackOnPress={null}>
      <ScreenHeading title={pick("المفضلة", "Favorites")} subtitle={pick("الأذكار والأحاديث التي اخترت الاحتفاظ بها", "The adhkar and hadith you chose to keep")} showBack />
      {entries.length === 0 && hadithEntries.length === 0 ? (
        <SulyCard>
          <MaterialCommunityIcons name="heart-outline" size={34} color={colors.gold} />
          <Text style={{ color: colors.text, fontSize: fs(17), fontWeight: "700", textAlign: startAlign() }}>{pick("لا توجد عناصر في المفضلة بعد", "Nothing in your favorites yet")}</Text>
          <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(22) }}>{pick("اضغط على علامة القلب بجانب أي ذكر أو حديث، وسيظهر هنا تلقائيًا.", "Tap the heart next to any dhikr or hadith and it will appear here automatically.")}</Text>
          <SulyButton title={pick("افتح الأذكار", "Open adhkar")} onPress={() => router.push("/(tabs)/adhkar")} secondary />
        </SulyCard>
      ) : (
        <>
          {entries.map((entry) => (
            <SulyCard key={entry.id}>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <Pressable onPress={() => removeFavorite(entry.id)} accessibilityRole="button" accessibilityLabel={pick("إزالة من المفضلة", "Remove from favorites")} style={{ padding: 6 }}>
                  <MaterialCommunityIcons name="heart" size={23} color={colors.gold} />
                </Pressable>
                <View style={{ flex: 1, alignItems: "flex-end", marginRight: 8 }}>
                  <Text style={{ color: colors.text, fontSize: fs(17), fontWeight: "700", textAlign: startAlign() }}>{entry.title}</Text>
                  {entry.repetition ? <Text style={{ color: colors.gold, fontSize: fs(12), marginTop: 3 }}>{entry.repetition}</Text> : null}
                </View>
              </View>
              <Text selectable style={{ color: colors.text, fontSize: fs(19), lineHeight: fs(34), textAlign: startAlign() }}>{entry.body}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{entry.sourceReference}</Text>
              <SulyButton title={pick("إزالة من المفضلة", "Remove from favorites")} secondary onPress={() => removeFavorite(entry.id)} />
            </SulyCard>
          ))}
          {hadithEntries.map((hadith) => (
            <SulyCard key={hadith.id}>
              <View style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between" }}>
                <Pressable
                  onPress={() => removeFavorite("حديث-" + hadith.id)}
                  accessibilityRole="button"
                  accessibilityLabel={pick("إزالة الحديث من المفضلة", "Remove hadith from favorites")}
                  style={{ padding: 6 }}
                >
                  <MaterialCommunityIcons name="heart" size={23} color={colors.gold} />
                </Pressable>
                <Text style={{ color: colors.gold, fontSize: fs(12), fontWeight: "800", textAlign: startAlign() }}>{hadith.category}</Text>
              </View>
              <Text selectable style={{ color: colors.text, fontSize: fs(19), lineHeight: fs(34), textAlign: startAlign() }}>{hadith.text}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{pick("الراوي", "Narrator")}: {hadith.narrator}</Text>
              <Text style={{ color: colors.gold, fontSize: fs(12), textAlign: startAlign() }}>{formatHadithReference(hadith)}</Text>
              <HadithSharhButton book={hadith.book} number={hadith.number} />
              {arbaeenLessonRoute(hadith.nawawi) ? (
                <SulyButton title={t("arbaeen.openLesson")} secondary onPress={() => router.push(arbaeenLessonRoute(hadith.nawawi) as never)} />
              ) : null}
              <SulyButton title={pick("إزالة من المفضلة", "Remove from favorites")} secondary onPress={() => removeFavorite("حديث-" + hadith.id)} />
            </SulyCard>
          ))}
        </>
      )}
    </AppScreen>
  );
}
