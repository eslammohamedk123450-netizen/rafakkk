import { fs } from "@/lib/typography";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { AppScreen, ScreenHeading, SectionTitle, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { localDateKey } from "@/lib/app-store";
import { startAlign, useLanguage } from "@/lib/i18n";
import { QURAN_SURAHS, getQuranVerse, getSurahName } from "@/lib/quran";
import { getAyahTafsir } from "@/lib/quran/tafsir";
import { TADABBUR_ENTRIES, getDailyTadabbur, type TadabburEntry } from "@/lib/content/tadabbur-data";
import { toArabicDigits } from "@/lib/hijri/umalqura";

export default function TadabburScreen() {
  const { colors } = useSulyTheme();
  const { t, lang } = useLanguage();
  const today = localDateKey();
  const daily = getDailyTadabbur(today);
  const [selected, setSelected] = useState<TadabburEntry>(daily);

  const num = (n: number) => (lang === "ar" ? toArabicDigits(n) : String(n));
  const surahLabel = (surah: number) => {
    if (lang === "ar") return getSurahName(surah);
    return QURAN_SURAHS.find((s) => s.id === surah)?.englishName ?? "";
  };
  const refLabel = (surah: number, ayah: number) =>
    lang === "ar" ? `سورة ${surahLabel(surah)}، الآية ${num(ayah)}` : `Surah ${surahLabel(surah)}, verse ${num(ayah)}`;

  const verse = getQuranVerse(selected.surah, selected.ayah);
  const meaning = getAyahTafsir(selected.surah, selected.ayah);

  const label = { color: colors.gold, fontSize: fs(13), fontWeight: "700", textAlign: startAlign(), fontFamily: "Amiri-Bold" } as const;
  const body = { color: colors.text, fontSize: fs(16), lineHeight: fs(30), textAlign: startAlign(), fontFamily: "Amiri" } as const;
  const muted = { color: colors.muted, fontSize: fs(13), textAlign: startAlign(), fontFamily: "Amiri" } as const;

  return (
    <AppScreen scrollTopKey={selected.id}>
      <ScreenHeading title={t("tadabbur.title")} subtitle={t("tadabbur.subtitle")} showBack />

      <SulyCard>
        {selected.id === daily.id ? <Text style={label}>{t("tadabbur.today")}</Text> : null}
        <Text style={{ color: colors.text, fontSize: fs(24), lineHeight: fs(46), textAlign: "center", fontFamily: "Amiri" }}>{verse ? `﴿${verse.text}﴾` : ""}</Text>
        <Text style={{ ...muted, textAlign: "center" }}>{refLabel(selected.surah, selected.ayah)}</Text>
      </SulyCard>

      <SulyCard>
        <Text style={label}>{t("tadabbur.meaning")}</Text>
        <Text style={body}>{meaning ?? ""}</Text>
        <Text style={muted}>{t("tadabbur.source")}</Text>
      </SulyCard>

      <SulyCard>
        <Text style={label}>{t("tadabbur.question")}</Text>
        <Text style={body}>{lang === "ar" ? selected.question.ar : selected.question.en}</Text>
      </SulyCard>

      <SulyCard>
        <Text style={label}>{t("tadabbur.action")}</Text>
        <Text style={body}>{lang === "ar" ? selected.action.ar : selected.action.en}</Text>
      </SulyCard>

      <SectionTitle>{t("tadabbur.all")}</SectionTitle>
      <View style={{ gap: 8 }}>
        {TADABBUR_ENTRIES.map((entry) => {
          const active = entry.id === selected.id;
          return (
            <Pressable
              key={entry.id}
              accessibilityRole="button"
              onPress={() => setSelected(entry)}
              style={{ borderRadius: 16, borderWidth: 1, borderColor: active ? colors.gold : colors.border, backgroundColor: active ? colors.card : colors.surface, padding: 12, gap: 4 }}
            >
              <Text style={{ color: active ? colors.gold : colors.text, fontSize: fs(15), fontWeight: "700", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{refLabel(entry.surah, entry.ayah)}</Text>
              <Text style={{ color: colors.muted, fontSize: fs(14), textAlign: startAlign(), fontFamily: "Amiri" }}>{lang === "ar" ? entry.question.ar : entry.question.en}</Text>
            </Pressable>
          );
        })}
      </View>
    </AppScreen>
  );
}
