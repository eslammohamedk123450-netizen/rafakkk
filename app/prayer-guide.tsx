import { Linking, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { PRAYER_GUIDE_SECTIONS, PRAYER_GUIDE_SOURCES, type GuideSource } from "@/lib/content/prayer-guide";

function SourceLink({ source }: { source: GuideSource }) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="link"
      onPress={() => Linking.openURL(source.url)}
      style={{ flexDirection: "row-reverse", alignItems: "center", alignSelf: "flex-start", gap: 6, paddingVertical: 3 }}
    >
      <MaterialCommunityIcons name="open-in-new" size={15} color={colors.gold} />
      <Text style={{ color: colors.gold, textAlign: "right", fontSize: 12, fontWeight: "700", textDecorationLine: "underline", flexShrink: 1 }}>
        {source.label}
      </Text>
    </Pressable>
  );
}

export default function PrayerGuideScreen() {
  const { colors } = useSulyTheme();

  return (
    <AppScreen>
      <ScreenHeading title="شرح الصلاة" subtitle="دليل مرتب للطهارة والصلاة والأذكار والخلاف الفقهي" />

      <SulyCard style={{ backgroundColor: colors.card }}>
        <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 8 }}>
          <MaterialCommunityIcons name="book-open-variant" size={21} color={colors.gold} />
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: 16, textAlign: "right", flex: 1 }}>دليل تعليمي موثّق</Text>
        </View>
        <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 24 }}>
          يعرض الدليل خطوات عامة مع مصادرها. بعض تفاصيل الصلاة والوضوء محل خلاف فقهي معتبر؛ لذلك لا يفرض التطبيق مذهبًا واحدًا، ولا يغني الدليل عن سؤال أهل العلم في الحالات الخاصة.
        </Text>
      </SulyCard>

      {PRAYER_GUIDE_SECTIONS.map((section) => (
        <View key={section.id} style={{ gap: 10 }}>
          <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 8, paddingHorizontal: 2 }}>
            <View style={{ width: 5, height: 25, borderRadius: 4, backgroundColor: colors.gold }} />
            <Text style={{ color: colors.text, fontSize: 19, fontWeight: "900", textAlign: "right", flex: 1 }}>{section.title}</Text>
          </View>
          <SulyCard>
            {section.intro ? (
              <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 24 }}>{section.intro}</Text>
            ) : null}
            {section.items.map((item, index) => (
              <View key={item.title} style={{ gap: 7, paddingTop: index === 0 ? 0 : 12, borderTopWidth: index === 0 ? 0 : 1, borderTopColor: colors.border }}>
                <View style={{ flexDirection: "row-reverse", alignItems: "flex-start", gap: 9 }}>
                  <View style={{ width: 27, height: 27, borderRadius: 9, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ color: colors.gold, fontWeight: "900", fontSize: 12 }}>{index + 1}</Text>
                  </View>
                  <Text style={{ color: colors.text, fontWeight: "800", fontSize: 15, textAlign: "right", flex: 1, lineHeight: 23 }}>{item.title}</Text>
                </View>
                <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 25, fontSize: 14 }}>{item.body}</Text>
                <SourceLink source={item.source} />
              </View>
            ))}
            <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 }}>
              <Text style={{ color: colors.muted, textAlign: "right", fontSize: 11 }}>المصدر الأساسي للقسم</Text>
              <SourceLink source={section.source} />
            </View>
          </SulyCard>
        </View>
      ))}

      <View style={{ gap: 10 }}>
        <Text style={{ color: colors.text, fontSize: 19, fontWeight: "900", textAlign: "right" }}>٧. المصادر والمراجع</Text>
        <SulyCard>
          <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 22 }}>
            الروابط التالية هي المراجع المستخدمة في هذا الدليل. نصوص الأذكار من صفحات حصن المسلم على Sunnah.com، والشرح الفقهي من دار الإفتاء المصرية. لم تُستخدم صور مواقع الفتوى.
          </Text>
          {PRAYER_GUIDE_SOURCES.map((source) => (
            <SourceLink key={source.url} source={source} />
          ))}
        </SulyCard>
      </View>
    </AppScreen>
  );
}
