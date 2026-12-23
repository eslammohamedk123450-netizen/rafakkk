import { fs } from "@/lib/typography";
import { useEffect, useRef, useState } from "react";
import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AppScreen, ScreenHeading, SulyCard, useSulyTheme } from "@/components/suly-ui";
import { PRAYER_GUIDE_SECTIONS, type GuideSource } from "@/lib/content/prayer-guide";
import { rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

function SourceText({ source }: { source?: GuideSource }) {
  const { colors } = useSulyTheme();
  if (!source) return null;
  return (
    <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(12), fontWeight: "600" }}>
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
      <ScreenHeading title={pick("شرح الصلاة", "Prayer Guide")} subtitle={pick("دليل مرتب للطهارة والصلاة والأذكار والخلاف الفقهي", "An organized guide to purification, prayer, remembrance and juristic differences")} showBack />

      <SulyCard style={{ backgroundColor: colors.card }}>
        <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8 }}>
          <MaterialCommunityIcons name="book-open-variant" size={21} color={colors.gold} />
          <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(16), textAlign: startAlign(), flex: 1 }}>{pick("دليل تعليمي موثّق", "A documented learning guide")}</Text>
        </View>
        <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(24) }}>
          {pick("يعرض الدليل خطوات عامة مع مصادرها. بعض تفاصيل الصلاة والوضوء محل خلاف فقهي معتبر؛ لذلك لا يفرض التطبيق مذهبًا واحدًا، ولا يغني الدليل عن سؤال أهل العلم في الحالات الخاصة.", "The guide gives general steps with their sources. Some details of prayer and wudu are matters of recognized juristic difference, so the app does not impose a single school, and the guide does not replace asking scholars in individual cases.")}
        </Text>
      </SulyCard>

      {PRAYER_GUIDE_SECTIONS.map((section) => (
        <View key={section.id} style={{ gap: 10 }} onLayout={(e) => { layouts.current.section[section.id] = e.nativeEvent.layout.y; setLayoutTick((n) => n + 1); }}>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 8, paddingHorizontal: 2 }}>
            <View style={{ width: 5, height: 25, borderRadius: 4, backgroundColor: colors.gold }} />
            <Text style={{ color: colors.text, fontSize: fs(19), fontWeight: "900", textAlign: startAlign(), flex: 1 }}>{section.title}</Text>
          </View>
          <View onLayout={(e) => { layouts.current.card[section.id] = e.nativeEvent.layout.y; setLayoutTick((n) => n + 1); }}>
          <SulyCard>
            {section.intro ? (
              <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(24) }}>{section.intro}</Text>
            ) : null}
            {section.items.map((item, index) => (
              <View key={item.title} onLayout={(e) => { layouts.current.item[`${section.id}:${index}`] = e.nativeEvent.layout.y; setLayoutTick((n) => n + 1); }} style={{ gap: 7, paddingTop: index === 0 ? 0 : 12, borderTopWidth: index === 0 ? 0 : 1, borderTopColor: colors.border }}>
                <View style={{ flexDirection: rowDir(), alignItems: "flex-start", gap: 9 }}>
                  <View style={{ width: 27, height: 27, borderRadius: 9, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ color: colors.gold, fontWeight: "900", fontSize: fs(12) }}>{index + 1}</Text>
                  </View>
                  <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(15), textAlign: startAlign(), flex: 1, lineHeight: fs(23) }}>{item.title}</Text>
                </View>
                <Text style={{ color: colors.muted, textAlign: startAlign(), lineHeight: fs(25), fontSize: fs(14) }}>{item.body}</Text>
                <SourceText source={item.source} />
              </View>
            ))}
            <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 }}>
              <Text style={{ color: colors.muted, textAlign: startAlign(), fontSize: fs(11) }}>{pick("المصدر الأساسي للقسم", "Main source of the section")}</Text>
              <SourceText source={section.source} />
            </View>
          </SulyCard>
          </View>
        </View>
      ))}
    </AppScreen>
  );
}
