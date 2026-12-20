import { fs } from "@/lib/typography";
import { useEffect, useMemo, useState } from "react";
import { InteractionManager, Pressable, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, useSulyTheme } from "@/components/suly-ui";
import { usePacksTick } from "@/lib/content-packs/loader";
import { packsVersion } from "@/lib/content-packs/registry";
import { buildSearchEntries, searchAll, type SearchKind } from "@/lib/search";
import { getLang, rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];
const KIND_LABEL: Record<SearchKind, string> = { topic: "موضوع", hadith: "حديث", story: "قصة", tool: "قسم" };
const KIND_ICON: Record<SearchKind, IconName> = { topic: "book-open-variant", hadith: "format-quote-close", story: "book-heart-outline", tool: "view-grid-outline" };

export default function SearchScreen() {
  const router = useRouter();
  const { colors } = useSulyTheme();
  usePacksTick();
  const version = packsVersion();
  const [query, setQuery] = useState("");
  const [ready, setReady] = useState(false);
  const [debounced, setDebounced] = useState("");
  // بناء فهرس البحث (تطبيع كل المحتوى) عمل ثقيل: نؤجله حتى تستقر الشاشة بدل تجميد أول ضغطة مفتاح.
  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      setTimeout(() => { buildSearchEntries(); setReady(true); }, 0);
    });
    return () => task.cancel();
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query), 200);
    return () => clearTimeout(timer);
  }, [query]);
  const results = useMemo(() => (ready ? searchAll(debounced) : []), [ready, debounced, version]);

  return (
    <AppScreen>
      <ScreenHeading title={pick("البحث", "Search")} subtitle={pick("في المواضيع والأحاديث والقصص", "In topics, hadith and stories")} showBack />
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10, borderRadius: 18, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 14 }}>
        <MaterialCommunityIcons name="magnify" size={22} color={colors.gold} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={pick("اكتب كلمة للبحث", "Type an Arabic word to search")}
          placeholderTextColor={colors.muted}
          autoFocus
          returnKeyType="search"
          style={{ flex: 1, color: colors.text, fontSize: fs(17), textAlign: startAlign(), paddingVertical: 13, outlineStyle: "none" } as never}
        />
      </View>
      {!ready && query.trim().length > 0 ? (
        <Text style={{ color: colors.muted, textAlign: "center", fontSize: fs(14), paddingTop: 20 }}>{pick("جارٍ تجهيز البحث...", "Preparing search...")}</Text>
      ) : null}
      {ready && debounced.trim().length > 0 && results.length === 0 ? (
        <Text style={{ color: colors.muted, textAlign: "center", fontSize: fs(15), paddingTop: 20 }}>{pick("لا توجد نتائج لهذه الكلمة", "No results for this word")}</Text>
      ) : null}
      {ready && getLang() === "en" && debounced.trim().length > 0 && !/[\u0600-\u06FF]/.test(debounced) ? (
        <Text style={{ color: colors.muted, textAlign: "center", fontSize: fs(14), lineHeight: fs(22), paddingTop: 6 }}>{"Search works on Arabic words only, because the content is in Arabic. Try typing the word in Arabic."}</Text>
      ) : null}
      {results.map((entry) => (
        <Pressable
          key={entry.id}
          accessibilityRole="button"
          onPress={() => router.push((entry.params ? { pathname: entry.route, params: entry.params } : entry.route) as never)}
          style={({ pressed }) => ({ flexDirection: rowDir(), gap: 12, borderRadius: 18, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, padding: 14, opacity: pressed ? 0.75 : 1 })}
        >
          <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
            <MaterialCommunityIcons name={KIND_ICON[entry.kind]} size={22} color={colors.gold} />
          </View>
          <View style={{ flex: 1, gap: 4, alignItems: "flex-end" }}>
            <Text style={{ color: colors.gold, fontSize: fs(11), fontWeight: "800" }}>{pick(KIND_LABEL[entry.kind], { topic: "Topic", hadith: "Hadith", story: "Story", tool: "Section" }[entry.kind])}{entry.sectionTitle ? " · " + entry.sectionTitle : ""}</Text>
            <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{entry.title}</Text>
            <Text numberOfLines={3} style={{ color: colors.muted, fontSize: fs(13), lineHeight: fs(22), textAlign: startAlign(), fontFamily: "Amiri" }}>{entry.snippet}</Text>
          </View>
        </Pressable>
      ))}
    </AppScreen>
  );
}
