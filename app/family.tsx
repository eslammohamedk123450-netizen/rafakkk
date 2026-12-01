import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { FAMILY_SECTIONS, type FamilySection } from "@/lib/content/family-data";
import { useSulyTheme } from "@/components/suly-ui";

const SECTION_ICONS: Record<string, React.ComponentProps<typeof MaterialCommunityIcons>["name"]> = {
  spouses: "handshake-outline",
  children: "human-child",
  parents: "human-male-female-child",
};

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
            <Text style={{ color: colors.text, fontSize: 17, fontWeight: "900", textAlign: "right" }}>{section.title}</Text>
            <Text style={{ color: colors.muted, fontSize: 12, textAlign: "right", lineHeight: 20 }}>{section.description}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-left" size={24} color={colors.muted} />
        </View>
        <Text style={{ color: colors.gold, fontSize: 12, fontWeight: "800", textAlign: "right" }}>
          {section.points.length === 4 ? "٤ إرشادات" : "إرشادات"}
        </Text>
      </View>
    </Pressable>
  );
}

export default function FamilyScreen() {
  const { colors } = useSulyTheme();
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const activeSection = FAMILY_SECTIONS.find((section) => section.id === activeSectionId) ?? null;

  return (
    <SafeAreaView edges={["top", "left", "right", "bottom"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: 18, paddingTop: 10, paddingBottom: 18, gap: 14 }}
      >
        {activeSection ? (
          <>
            <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 10 }}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="العودة إلى أقسام الأسرة"
                onPress={() => setActiveSectionId(null)}
                style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}
              >
                <MaterialCommunityIcons name="arrow-right" size={22} color={colors.gold} />
              </Pressable>
              <View style={{ flex: 1, alignItems: "flex-end" }}>
                <Text style={{ color: colors.text, fontSize: 23, fontWeight: "900", textAlign: "right" }}>{activeSection.title}</Text>
                <Text style={{ color: colors.muted, fontSize: 12, marginTop: 4, textAlign: "right", lineHeight: 20 }}>{activeSection.description}</Text>
              </View>
            </View>

            {activeSection.points.map((point, index) => (
              <View
                key={point.id}
                style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 20, padding: 16, gap: 10 }}
              >
                <View style={{ flexDirection: "row-reverse", alignItems: "center", gap: 9 }}>
                  <View style={{ width: 29, height: 29, borderRadius: 10, backgroundColor: colors.card, alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ color: colors.gold, fontWeight: "900", fontSize: 13 }}>{["١","٢","٣","٤","٥","٦"][index]}</Text>
                  </View>
                  <Text style={{ color: colors.text, flex: 1, textAlign: "right", fontSize: 16, fontWeight: "900" }}>{point.title}</Text>
                </View>
                <Text style={{ color: colors.muted, textAlign: "right", lineHeight: 25, fontSize: 14 }}>{point.paragraph}</Text>
                <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, gap: 7 }}>
                  <Text style={{ color: colors.gold, textAlign: "right", fontSize: 12, fontWeight: "900" }}>الدليل</Text>
                  <Text style={{ color: colors.text, textAlign: "right", fontSize: 15, lineHeight: 29, fontWeight: "700" }}>{point.evidence.text}</Text>
                  <Text style={{ color: colors.muted, textAlign: "right", fontSize: 12, fontWeight: "700" }}>{point.evidence.reference}</Text>
                </View>
              </View>
            ))}
          </>
        ) : (
          <>
            <View style={{ alignItems: "flex-end", gap: 5, paddingVertical: 5 }}>
              <Text style={{ color: colors.text, fontSize: 28, fontWeight: "900", textAlign: "right" }}>الأسرة</Text>
              <Text style={{ color: colors.muted, fontSize: 14, textAlign: "right", lineHeight: 22 }}>إرشادات من القرآن الكريم لبناء المودة والرحمة وحسن المعاملة.</Text>
            </View>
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
    </SafeAreaView>
  );
}
