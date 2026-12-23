import { fs } from "@/lib/typography";
import { useMemo, useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Svg, { Circle, Line, Text as SvgText } from "react-native-svg";
import { SafeAreaView } from "react-native-safe-area-context";
import { SEERAH_MAP_EVENTS } from "@/lib/content/seerah-map";
import { clipParagraph, projectStops, stepIndex, stopChapters } from "@/lib/seerah-map/map";
import { FloatingBackButton, ScreenHeading, useFloatingBack, useSulyTheme, contentColumn } from "@/components/suly-ui";
import { pick } from "@/lib/i18n/localize";
import { rowDir, startAlign } from "@/lib/i18n";

export default function SeerahMapScreen() {
  const { colors } = useSulyTheme();
  const router = useRouter();
  const floating = useFloatingBack();
  const { width: winW } = useWindowDimensions();
  const [eventIdx, setEventIdx] = useState(0);
  const [stopIdx, setStopIdx] = useState(0);
  const event = SEERAH_MAP_EVENTS[eventIdx];
  const stop = event.stops[Math.min(stopIdx, event.stops.length - 1)];
  const W = Math.min(winW - 36, 560);
  const H = 300;
  const pts = useMemo(() => projectStops(event.stops, W, H), [event, W]);
  const chapters = stopChapters(stop);
  const selectEvent = (i: number) => {
    setEventIdx(i);
    setStopIdx(0);
  };
  const openLesson = () => {
    router.push({ pathname: "/seerah", params: { section: "seerah-madani", topic: stop.topic } } as never);
  };
  const btn = (label: string, icon: "chevron-right" | "chevron-left", onPress: () => void, disabled: boolean) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: disabled ? 0.35 : pressed ? 0.76 : 1, flexDirection: rowDir(), alignItems: "center", gap: 4, backgroundColor: colors.card, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 })}
    >
      <MaterialCommunityIcons name={icon} size={18} color={colors.gold} />
      <Text style={{ color: colors.text, fontSize: fs(12.5), fontWeight: "800" }}>{label}</Text>
    </Pressable>
  );
  return (
    <SafeAreaView edges={["top", "left", "right", "bottom"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        onScroll={floating.onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ ...contentColumn, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 24, gap: 14 }}
      >
        <ScreenHeading
          title={pick("خريطة السيرة", "Seerah map")}
          subtitle={pick("اختر حدثا لترى محطاته. المواضع رسم تقريبي للتوضيح وليست خريطة دقيقة.", "Pick an event to see its stops. Positions are an approximate drawing for illustration, not an exact map.")}
          showBack
          onBack={() => router.back()}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {SEERAH_MAP_EVENTS.map((e, i) => (
            <Pressable
              key={e.id}
              accessibilityRole="button"
              accessibilityState={{ selected: i === eventIdx }}
              onPress={() => selectEvent(i)}
              style={{ backgroundColor: i === eventIdx ? colors.gold : colors.card, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 8 }}
            >
              <Text style={{ color: i === eventIdx ? colors.background : colors.text, fontWeight: "900", fontSize: fs(13.5) }}>{pick(e.title, e.titleEn)}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <Text style={{ color: colors.gold, fontSize: fs(12.5), fontWeight: "900", textAlign: startAlign() }}>{pick(event.date, event.dateEn)}</Text>
        <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, alignItems: "center", padding: 6 }}>
          <Svg width={W} height={H}>
            {pts.slice(1).map((p, i) => (
              <Line key={"l" + i} x1={pts[i].x} y1={pts[i].y} x2={p.x} y2={p.y} stroke={colors.gold} strokeWidth={2} strokeDasharray="6 5" />
            ))}
            {pts.map((p, i) => (
              <Circle key={"c" + i} cx={p.x} cy={p.y} r={i === stopIdx ? 11 : 7} fill={i === stopIdx ? colors.gold : colors.card} stroke={colors.gold} strokeWidth={2} onPress={() => setStopIdx(i)} />
            ))}
            {pts.map((p, i) => (
              <SvgText key={"t" + i} x={Math.min(W - 30, Math.max(30, p.x))} y={p.y + (i % 2 === 0 ? -16 : 28)} fill={colors.text} fontSize={13} fontWeight="bold" textAnchor="middle" onPress={() => setStopIdx(i)}>
                {pick(event.stops[i].name, event.stops[i].nameEn)}
              </SvgText>
            ))}
          </Svg>
          <Text style={{ color: colors.muted, fontSize: fs(11), paddingBottom: 6 }}>{pick("رسم تقريبي للتوضيح", "Approximate drawing for illustration")}</Text>
        </View>
        <View style={{ flexDirection: rowDir(), justifyContent: "space-between" }}>
          {btn(pick("المحطة السابقة", "Previous stop"), "chevron-right", () => setStopIdx(stepIndex(stopIdx, -1, event.stops.length)), stopIdx === 0)}
          {btn(pick("المحطة التالية", "Next stop"), "chevron-left", () => setStopIdx(stepIndex(stopIdx, 1, event.stops.length)), stopIdx >= event.stops.length - 1)}
        </View>
        <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 15, gap: 10 }}>
          <Text style={{ color: colors.text, fontSize: fs(18), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{pick(stop.name, stop.nameEn)}</Text>
          {chapters.map((c) => (
            <View key={c.title} style={{ gap: 4 }}>
              <Text style={{ color: colors.gold, fontSize: fs(14), fontWeight: "900", textAlign: startAlign() }}>{c.title}</Text>
              {c.paragraphs.slice(0, 2).map((para, i) => (
                <Text key={i} style={{ color: colors.muted, fontSize: fs(14), lineHeight: fs(26), textAlign: startAlign(), fontFamily: "Amiri" }}>{clipParagraph(para)}</Text>
              ))}
            </View>
          ))}
          <Pressable accessibilityRole="button" onPress={openLesson} style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1 })}>
            <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 6 }}>
              <MaterialCommunityIcons name="book-open-page-variant-outline" size={17} color={colors.gold} />
              <Text style={{ color: colors.gold, fontSize: fs(12.5), fontWeight: "800" }}>{pick("اقرأ الدرس كاملا", "Read the full lesson")}</Text>
            </View>
          </Pressable>
        </View>
        <View style={{ flexDirection: rowDir(), justifyContent: "space-between" }}>
          {btn(pick("الحدث السابق", "Previous event"), "chevron-right", () => selectEvent(stepIndex(eventIdx, -1, SEERAH_MAP_EVENTS.length)), eventIdx === 0)}
          {btn(pick("الحدث التالي", "Next event"), "chevron-left", () => selectEvent(stepIndex(eventIdx, 1, SEERAH_MAP_EVENTS.length)), eventIdx >= SEERAH_MAP_EVENTS.length - 1)}
        </View>
      </ScrollView>
      <FloatingBackButton visible={floating.visible} onPress={() => router.back()} />
    </SafeAreaView>
  );
}
