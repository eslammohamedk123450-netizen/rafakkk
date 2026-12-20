import { fs } from "@/lib/typography";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { SEERAH_TIMELINE, type SeerahTimelineEvent } from "@/lib/content/seerah-timeline";
import { FloatingBackButton, ScreenHeading, useFloatingBack, useSulyTheme, contentColumn } from "@/components/suly-ui";
import { getLang, rowDir, startAlign } from "@/lib/i18n";
import { EN } from "@/lib/content/en/seerah-timeline";
import { localize, pick } from "@/lib/i18n/localize";

function EventCard({ event }: { event: SeerahTimelineEvent }) {
  const { colors } = useSulyTheme();
  const router = useRouter();
  const openLesson = () => {
    router.push({ pathname: "/seerah", params: { section: event.section, topic: event.topic } } as never);
  };
  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 15, gap: 9 }}>
      <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
        <View style={{ backgroundColor: colors.card, borderRadius: 10, paddingHorizontal: 9, paddingVertical: 4 }}>
          <Text style={{ color: colors.gold, fontSize: fs(11.5), fontWeight: "900", fontFamily: "Amiri-Bold" }}>{event.date}</Text>
        </View>
      </View>
      <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "900", textAlign: startAlign(), lineHeight: fs(28), fontFamily: "Amiri-Bold" }}>{event.title}</Text>
      <Text style={{ color: colors.muted, fontSize: fs(13.5), textAlign: startAlign(), lineHeight: fs(24), fontFamily: "Amiri" }}>{event.description}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={pick("افتح درس ", "Open the lesson: ") + event.title}
        onPress={openLesson}
        style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1 })}
      >
        <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 6 }}>
          <MaterialCommunityIcons name="book-open-page-variant-outline" size={17} color={colors.gold} />
          <Text style={{ color: colors.gold, fontSize: fs(12.5), fontWeight: "800" }}>{pick("اقرأ الدرس كاملا", "Read the full lesson")}</Text>
          <MaterialCommunityIcons name={getLang() === "en" ? "chevron-right" : "chevron-left"} size={17} color={colors.gold} />
        </View>
      </Pressable>
    </View>
  );
}

export default function SeerahTimelineScreen() {
  const { colors } = useSulyTheme();
  const router = useRouter();
  const floating = useFloatingBack();
  return (
    <SafeAreaView edges={["top", "left", "right", "bottom"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        onScroll={floating.onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ ...contentColumn, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 18, gap: 14 }}
      >
        <ScreenHeading
          title={pick("خط السيرة الزمني", "Seerah Timeline")}
          subtitle={pick("أحداث السيرة من المولد إلى الوفاة بتواريخ هجرية تقريبية، وكل حدث يفتح درسه الكامل في شاشة السيرة.", "The events of the Seerah from birth to death with approximate Hijri dates. Each event opens its full lesson in the Seerah screen.")}
          showBack
          onBack={() => router.back()}
        />
        {localize(SEERAH_TIMELINE, EN).map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </ScrollView>
      <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: 15, paddingTop: 10, paddingBottom: 8, backgroundColor: colors.background }}>
        <Text style={{ color: colors.muted, textAlign: "center", fontSize: fs(11), lineHeight: fs(19) }}>
          {pick("دروس تاريخية من مصادر مسماة، وفي المسائل الدينية اسأل عالمًا أو دار الإفتاء المصرية", "Historical lessons from named sources. For religious questions, ask a scholar or Egypt's Dar al-Ifta.")}
        </Text>
      </View>
      <FloatingBackButton visible={floating.visible} onPress={() => router.back()} />
    </SafeAreaView>
  );
}
