import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { FAMILY_SECTIONS, type FamilySection } from "@/lib/content/family-data";
import type { FamilyEvidence, FamilyTopic } from "@/lib/content/family-parents-data";
import { FloatingBackButton, ScreenHeading, useFloatingBack, useSulyTheme } from "@/components/suly-ui";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

const SECTION_ICONS: Record<string, IconName> = {
  spouses: "handshake-outline",
  children: "human-child",
  parents: "human-male-female-child",
  inheritance: "scale-balance",
};

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function toArabicDigits(value: number): string {
  return String(value).replace(/\d/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

function sectionCountLabel(section: FamilySection): string {
  return toArabicDigits(section.topics?.length ?? 0) + " موضوعات";
}

function SectionCard({ section, onPress }: { section: FamilySection; onPress: () => void }) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={"افتح قسم " + section.title}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1 })}
    >
      <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, padding: 17, gap: 11 }}>
        <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 12 }}>
          <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
            <MaterialCommunityIcons name={SECTION_ICONS[section.id]} size={25} color={colors.gold} />
          </View>
          <View style={{ flex: 1, alignItems: "flex-end", gap: 5 }}>
            <Text style={{ color: colors.text, fontSize: 19, fontWeight: "900", textAlign: "right", fontFamily: "Amiri-Bold" }}>{section.title}</Text>
            <Text style={{ color: colors.muted, fontSize: 14, textAlign: "right", lineHeight: 24, fontFamily: "Amiri" }}>{section.description}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-left" size={24} color={colors.muted} />
        </View>
        <Text style={{ color: colors.gold, fontSize: 12, fontWeight: "800", textAlign: "right" }}>
          {sectionCountLabel(section)}
        </Text>
      </View>
    </Pressable>
  );
}

function TopicCard({ topic, onPress }: { topic: FamilyTopic; onPress: () => void }) {
  const { colors } = useSulyTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={"افتح موضوع " + topic.title}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.76 : 1, flex: 1 })}
    >
      <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 14, gap: 9, minHeight: 128 }}>
        <View style={{ width: 44, height: 44, borderRadius: 15, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
          <MaterialCommunityIcons name={topic.icon as IconName} size={23} color={colors.gold} />
        </View>
        <Text style={{ color: colors.text, fontSize: 16, fontWeight: "900", textAlign: "right", lineHeight: 26, fontFamily: "Amiri-Bold" }}>{topic.title}</Text>
        <Text style={{ color: colors.muted, fontSize: 11, fontWeight: "700", textAlign: "right" }}>
          {toArabicDigits(topic.items.length) + " نصوص"}
        </Text>
      </View>
    </Pressable>
  );
}

function EvidenceCard({ item, index }: { item: FamilyEvidence; index: number }) {
  const { colors } = useSulyTheme();
  return (
    <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 }}>
      <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 9 }}>
        <View style={{ width: 28, height: 28, borderRadius: 10, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: colors.gold, fontWeight: "900", fontSize: 12 }}>{toArabicDigits(index + 1)}</Text>
        </View>
        <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
      </View>
      <Text style={{ color: colors.text, textAlign: "right", fontSize: 18, lineHeight: 36, fontWeight: "700", fontFamily: "Amiri-Bold" }}>{item.text}</Text>
      <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12, fontWeight: "700" }}>{item.reference}</Text>
    </View>
  );
}

export default function FamilyScreen() {
  const { colors } = useSulyTheme();
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const activeSection = FAMILY_SECTIONS.find((section) => section.id === activeSectionId) ?? null;
  const activeTopic = activeSection?.topics?.find((topic) => topic.id === activeTopicId) ?? null;

  const floating = useFloatingBack();

  const goBack = () => {
    if (activeTopic) {
      setActiveTopicId(null);
      return;
    }
    setActiveSectionId(null);
  };

  return (
    <SafeAreaView edges={["top", "left", "right", "bottom"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        onScroll={floating.onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingHorizontal: 18, paddingTop: 10, paddingBottom: 18, gap: 14 }}
      >
        <ScreenHeading
          title={activeTopic?.title ?? activeSection?.title ?? "الأسرة والمجتمع"}
          subtitle={activeTopic ? "آيات وأحاديث في هذا الموضوع" : activeSection?.description ?? "إرشادات من القرآن الكريم والسنة لبناء المودة والرحمة وحسن المعاملة في البيت ومع الناس."}
          showBack
          onBack={activeSection ? goBack : undefined}
        />
        {activeTopic ? (
          <>
            <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 }}>
              <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: "right" }}>الدرس</Text>
              {activeTopic.plainLesson.text.split("\n\n").map((paragraph, index) => (
                <Text key={index} style={{ color: colors.text, textAlign: "right", fontSize: 17, lineHeight: 34, fontFamily: "Amiri" }}>{paragraph}</Text>
              ))}
            </View>
            <Text style={{ color: colors.muted, fontSize: 12, fontWeight: "800", textAlign: "right" }}>الأدلة</Text>
            {activeTopic.items.map((item, index) => (
              <EvidenceCard key={activeTopic.id + "-" + index} item={item} index={index} />
            ))}
            <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 }}>
              <Text style={{ color: colors.gold, fontSize: 13, fontWeight: "900", textAlign: "right" }}>الشرح</Text>
              <Text style={{ color: colors.text, textAlign: "right", fontSize: 17, lineHeight: 34, fontFamily: "Amiri" }}>{activeTopic.lesson.text}</Text>
              <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12, fontWeight: "700" }}>
                {"تفسير ابن كثير · " + activeTopic.lesson.reference}
              </Text>
            </View>
          </>
        ) : activeSection?.topics ? (
          <View style={{ gap: 12 }}>
            {Array.from({ length: Math.ceil(activeSection.topics!.length / 2) }, (_, row) => row).map((row) => {
              const slice = activeSection.topics!.slice(row * 2, row * 2 + 2);
              if (slice.length === 0) return null;
              return (
                <View key={row} style={{ flexDirection: "row-reverse", gap: 12 }}>
                  {slice.map((topic) => (
                    <TopicCard key={topic.id} topic={topic} onPress={() => setActiveTopicId(topic.id)} />
                  ))}
                  {slice.length === 1 ? <View style={{ flex: 1 }} /> : null}
                </View>
              );
            })}
          </View>
        ) : (
          <>
            {FAMILY_SECTIONS.map((section) => (
              <SectionCard key={section.id} section={section} onPress={() => setActiveSectionId(section.id)} />
            ))}
          </>
        )}
      </ScrollView>

      <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: 15, paddingTop: 10, paddingBottom: 8, backgroundColor: colors.background }}>
        <Text style={{ color: colors.muted, textAlign: "center", fontSize: 11, lineHeight: 19 }}>
          إرشادات عامة للتذكير، وفي المسائل الخاصة يُرجع إلى أهل العلم والاختصاص
        </Text>
      </View>
          <FloatingBackButton visible={floating.visible} onPress={activeSection ? goBack : undefined} />
    </SafeAreaView>
  );
}
