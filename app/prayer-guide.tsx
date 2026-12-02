import { useEffect, useRef, useState } from "react";
import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { TaharaArt } from "@/components/tahara-art";
import { SalahArt } from "@/components/salah-art";
import { PRAYER_GUIDE_SECTIONS, type GuideSource } from "@/lib/content/prayer-guide";

function SourceText({ source }: { source?: GuideSource }) {
  const { colors } = useSulyTheme();
  if (!source) return null;
  return (
    <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12, fontWeight: "600" }}>
      {source.label}
    </Text>
  );
}

export default function PrayerGuideScreen() {
  const { colors } = useSulyTheme();
  const params = useLocalSearchParams<{ section?: string; topic?: string }>();
  // رابط الخطوة من البحث: القسم + رقم الخطوة. أي قيمة ناقصة أو خاطئة تفتح الصفحة من أولها.
  const targetSection = PRAYER_GUIDE_SECTIONS.find((s) => s.id === String(params.section ?? ""));
  const targetIndex = Number(params.topic) - 1;
  const targetKey = targetSection && Number.isInteger(targetIndex) && targetIndex >= 0 && targetIndex < targetSection.items.length ? `${targetSection.id}:${targetIndex}` : null;
  const layouts = useRef<{ section: Record<string, number>; card: Record<string, number>; item: Record<string, number> }>({ section: {}, card: {}, item: {} });
  const [layoutTick, setLayoutTick] = useState(0);
  const [scrollToY, setScrollToY] = useState<number | null>(null);
  const done = useRef<string | null>(null);

  useEffect(() => {
    if (!targetKey || done.current === targetKey) return;
    const sectionId = targetKey.split(":")[0];
    const { section, card, item } = layouts.current;
    if (section[sectionId] === undefined || card[sectionId] === undefined || item[targetKey] === undefined) return;
    done.current = targetKey;
    setScrollToY(section[sectionId] + card[sectionId] + item[targetKey] - 8);
  }, [targetKey, layoutTick]);

  return (
    <AppScreen floatingBackOnPress={null} scrollToY={scrollToY}>
      <ScreenHeading title="شرح الصلاة" subtitle="دليل مرتب للطهارة والصلاة والأذكار والخلاف الفقهي" showBack />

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
        <View key={section.id} style={{ gap: 10 }} onLayout={(e) => { layouts.current.section[section.id] = e.nativeEvent.layout.y; setLayoutTick((n) => n + 1); }}>
          <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 8, paddingHorizontal: 2 }}>
            <View style={{ width: 5, height: 25, borderRadius: 4, backgroundColor: colors.gold }} />
            <Text style={{ color: colors.text, fontSize: 19, fontWeight: "900", textAlign: "right", flex: 1 }}>{section.title}</Text>
          </View>
          <View onLayout={(e) => { layouts.current.card[section.id] = e.nativeEvent.layout.y; setLayoutTick((n) => n + 1); }}>
          <SulyCard>
            {section.intro ? (
              <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 24 }}>{section.intro}</Text>
            ) : null}
            {section.items.map((item, index) => (
              <View key={item.title} onLayout={(e) => { layouts.current.item[`${section.id}:${index}`] = e.nativeEvent.layout.y; setLayoutTick((n) => n + 1); }} style={{ gap: 7, paddingTop: index === 0 ? 0 : 12, borderTopWidth: index === 0 ? 0 : 1, borderTopColor: colors.border }}>
                <View style={{ flexDirection: "row-reverse", alignItems: "flex-start", gap: 9 }}>
                  <View style={{ width: 27, height: 27, borderRadius: 9, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ color: colors.gold, fontWeight: "900", fontSize: 12 }}>{index + 1}</Text>
                  </View>
                  <Text style={{ color: colors.text, fontWeight: "800", fontSize: 15, textAlign: "right", flex: 1, lineHeight: 23 }}>{item.title}</Text>
                </View>
                {item.art ? (
                  <View style={{ alignItems: "center", backgroundColor: colors.card, borderRadius: 16, paddingVertical: 8 }}>
                    {section.id === "steps" ? (
                      <SalahArt kind={item.art} stroke={colors.text} accent={colors.gold} />
                    ) : (
                      <TaharaArt kind={item.art} stroke={colors.text} accent={colors.gold} />
                    )}
                  </View>
                ) : null}
                <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 25, fontSize: 14 }}>{item.body}</Text>
                <SourceText source={item.source} />
              </View>
            ))}
            <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 }}>
              <Text style={{ color: colors.muted, textAlign: "right", fontSize: 11 }}>المصدر الأساسي للقسم</Text>
              <SourceText source={section.source} />
            </View>
          </SulyCard>
          </View>
        </View>
      ))}
    </AppScreen>
  );
}
