import { fs } from "@/lib/typography";
// شاشة «قبل أن تقدم»: تختار الموقف الذي أنت مقبل عليه، فتظهر لك الدروس الموجودة في التطبيق التي ينبغي مراجعتها أولًا.
import { Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { BEFORE_ACT_SITUATIONS, resolveBeforeActLink } from "@/lib/content/before-act-data";
import { FloatingBackButton, ScreenHeading, SulyCard, useFloatingBack, useSulyTheme, contentColumn } from "@/components/suly-ui";
import { rowDir, startAlign } from "@/lib/i18n";
import { safeIcon } from "@/lib/safe-icon";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

export default function BeforeActScreen() {
  const router = useRouter();
  const floating = useFloatingBack();
  const { colors } = useSulyTheme();

  return (
    <SafeAreaView edges={["top", "left", "right"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView onScroll={floating.onScroll} scrollEventThrottle={16} contentContainerStyle={{ ...contentColumn, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 20, gap: 14 }}>
        <ScreenHeading title="قبل أن تقدم" subtitle="موقف أنت مقبل عليه؟ راجع هذه الدروس أولًا، فكل رابط يفتح درسًا موثقًا في قسمه." showBack />
        {BEFORE_ACT_SITUATIONS.map((situation) => (
          <SulyCard key={situation.id} style={{ backgroundColor: colors.card, gap: 6 }}>
            <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10 }}>
              <MaterialCommunityIcons name={safeIcon(situation.icon)} size={22} color={colors.gold} />
              <View style={{ flex: 1, alignItems: "flex-end" }}>
                <Text style={{ color: colors.text, fontSize: fs(16), fontWeight: "800" }}>{situation.title}</Text>
                <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign() }}>{situation.intro}</Text>
              </View>
            </View>
            {situation.links.map((link) => {
              const resolved = resolveBeforeActLink(link);
              if (!resolved) return null;
              return (
                <Pressable
                  key={link.route + link.sectionId + link.topicId}
                  onPress={() => router.push({ pathname: resolved.route, params: { section: resolved.sectionId, topic: resolved.topicId } } as never)}
                  accessibilityRole="button"
                  accessibilityLabel={`${resolved.title}، من قسم ${resolved.sectionTitle}`}
                  style={{ flexDirection: rowDir(), alignItems: "center", justifyContent: "space-between", gap: 8, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8, minHeight: 40 }}
                >
                  <View style={{ flex: 1, alignItems: "flex-end" }}>
                    <Text style={{ color: colors.text, fontSize: fs(14), fontWeight: "700", textAlign: startAlign() }}>{resolved.title}</Text>
                    <Text style={{ color: colors.muted, fontSize: fs(11) }}>{resolved.sectionTitle}</Text>
                  </View>
                  <MaterialCommunityIcons name="chevron-left" size={20} color={colors.gold} />
                </Pressable>
              );
            })}
          </SulyCard>
        ))}
        <Text style={{ color: colors.muted, fontSize: fs(12), textAlign: startAlign(), lineHeight: fs(20) }}>هذه ترشيحات للدروس الموجودة في التطبيق، وليست فتوى في حالتك الخاصة؛ وفي الحالات الخاصة اسأل عالمًا.</Text>
      </ScrollView>
      <FloatingBackButton visible={floating.visible} />
    </SafeAreaView>
  );
}
