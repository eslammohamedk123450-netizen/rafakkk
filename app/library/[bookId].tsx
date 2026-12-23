import { fs } from "@/lib/typography";
import { HadithSharhButton } from "@/components/hadith-sharh";
import { useMemo, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { AppScreen, ScreenHeading, SulyCard, SulyInput, useSulyTheme, contentColumn } from "@/components/suly-ui";
import { getPack } from "@/lib/library/registry";
import { searchEntries } from "@/lib/library/search";
import { startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

export default function LibraryBookScreen() {
  const { bookId } = useLocalSearchParams<{ bookId: string }>();
  const pack = getPack(bookId);
  const { colors } = useSulyTheme();
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyFailedId, setCopyFailedId] = useState<string | null>(null);

  const entries = useMemo(() => pack ? searchEntries(pack, query) : [], [pack, query]);

  if (!pack) {
    return (
      <AppScreen>
        <ScreenHeading title={pick("المكتبة", "Library")} showBack />
        <SulyCard>
          <Text style={{ color: colors.text, fontSize: fs(16), textAlign: startAlign() }}>{pick("الكتاب غير موجود", "Book not found")}</Text>
        </SulyCard>
      </AppScreen>
    );
  }

  return (
    <AppScreen noBottomSpace floatingBackOnPress={null}>
      <ScreenHeading title={pack.title} subtitle={pack.author} showBack />
      <SulyInput label={pick("بحث في الكتاب", "Search the book")} value={query} onChangeText={setQuery} placeholder={pick("اكتب كلمة أو عبارة", "Type a word or phrase")} />
      <FlatList
        data={entries}
        keyExtractor={(entry) => entry.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ ...contentColumn, gap: 12, paddingBottom: 24 }}
        ListEmptyComponent={
          <SulyCard>
            <Text style={{ color: colors.muted, textAlign: startAlign() }}>{pick("لا توجد نتائج", "No results")}</Text>
          </SulyCard>
        }
        renderItem={({ item }) => (
          <SulyCard style={{ gap: 12 }}>
            {item.chapter ? (
              <View style={{ alignSelf: "flex-end", backgroundColor: colors.card, borderRadius: 999, paddingHorizontal: 11, paddingVertical: 6 }}>
                <Text style={{ color: colors.gold, fontSize: fs(12), fontWeight: "800" }}>{item.chapter}</Text>
              </View>
            ) : null}
            {item.title ? <Text style={{ color: colors.text, fontWeight: "800", textAlign: startAlign() }}>{item.title}</Text> : null}
            <Text selectable style={{ color: colors.text, fontSize: fs(19), lineHeight: fs(38), textAlign: startAlign(), fontFamily: "Amiri" }}>{item.text}</Text>
            {item.narrator ? <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>الراوي: {item.narrator}</Text> : null}
            <Text style={{ color: colors.gold, fontSize: fs(12), fontWeight: "800", textAlign: startAlign() }}>{item.reference}</Text>
            <Pressable
              onPress={async () => {
                try {
                  const copied = await Clipboard.setStringAsync([item.text, item.narrator ? pick("الراوي: ", "Narrator: ") + item.narrator : "", item.reference].filter(Boolean).join("\n"));
                  setCopiedId(copied ? item.id : null);
                  setCopyFailedId(copied ? null : item.id);
                } catch {
                  setCopiedId(null);
                  setCopyFailedId(item.id);
                }
              }}
              accessibilityRole="button"
              style={{ alignSelf: "flex-start", borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingVertical: 9, paddingHorizontal: 14 }}
            >
              <Text style={{ color: colors.text, fontWeight: "700" }}>{copiedId === item.id ? pick("تم النسخ", "Copied") : copyFailedId === item.id ? pick("تعذر النسخ", "Copy failed") : pick("نسخ", "Copy")}</Text>
            </Pressable>
            <HadithSharhButton reference={item.reference} />
          </SulyCard>
        )}
      />
    </AppScreen>
  );
}
