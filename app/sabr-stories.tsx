import { fs } from "@/lib/typography";
import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { startAlign, useLanguage } from "@/lib/i18n";
import { SABR_STORIES_ROUTE, SABR_STORY_GROUPS } from "@/lib/content/sabr-stories-data";
import { STORIES_REAL_SECTIONS } from "@/lib/content/stories-real-sections";
import { safeIcon } from "@/lib/safe-icon";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

function storyMeta(section: string, topic: string) {
  const sec = STORIES_REAL_SECTIONS.find((s) => s.id === section);
  return sec?.topics?.find((t) => t.id === topic) ?? null;
}

export default function SabrStoriesScreen() {
  const { colors } = useSulyTheme();
  const { t, lang } = useLanguage();
  const router = useRouter();

  const label = { color: colors.text, fontSize: fs(17), fontWeight: "800", textAlign: startAlign(), fontFamily: "Amiri-Bold" } as const;
  const hint = { color: colors.muted, fontSize: fs(14), textAlign: startAlign(), fontFamily: "Amiri" } as const;

  return (
    <AppScreen>
      <ScreenHeading title={t("sabrStories.title")} subtitle={t("sabrStories.subtitle")} showBack />

      {SABR_STORY_GROUPS.map((group) => (
        <SulyCard key={group.id}>
          <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 8 }}>
            <MaterialCommunityIcons name={safeIcon(group.icon)} size={22} color={colors.gold} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={label}>{lang === "ar" ? group.title.ar : group.title.en}</Text>
              <Text style={hint}>{lang === "ar" ? group.hint.ar : group.hint.en}</Text>
            </View>
          </View>
          <View style={{ gap: 6 }}>
            {group.stories.map((ref) => {
              const meta = storyMeta(ref.section, ref.topic);
              if (!meta) return null;
              return (
                <Pressable
                  key={ref.topic}
                  accessibilityRole="button"
                  onPress={() => router.push({ pathname: SABR_STORIES_ROUTE, params: { section: ref.section, topic: ref.topic } } as never)}
                  style={{ borderRadius: 13, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, padding: 10, flexDirection: "row-reverse", alignItems: "center", gap: 8 }}
                >
                  <MaterialCommunityIcons name={safeIcon(meta.icon)} size={20} color={colors.accent} />
                  <Text style={{ flex: 1, color: colors.text, fontSize: fs(15), fontWeight: "600", textAlign: startAlign(), fontFamily: "Amiri" }}>{meta.title}</Text>
                  <MaterialCommunityIcons name={lang === "ar" ? "chevron-left" : "chevron-right"} size={20} color={colors.muted} />
                </Pressable>
              );
            })}
          </View>
        </SulyCard>
      ))}

      <Text style={{ color: colors.muted, fontSize: fs(13), textAlign: startAlign(), fontFamily: "Amiri" }}>{t("sabrStories.footer")}</Text>
    </AppScreen>
  );
}
