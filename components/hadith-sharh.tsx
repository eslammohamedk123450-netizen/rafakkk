import { fs } from "@/lib/typography";
import { useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSulyTheme } from "@/components/suly-ui";
import { findSharh, sharhKey, sharhKeyFromReference } from "@/lib/content/hadith-sharh";
import { rowDir, startAlign } from "@/lib/i18n";
import { pick } from "@/lib/i18n/localize";

export const SHARH_LABEL = "تفسير الحديث";
const sharhLabel = () => pick(SHARH_LABEL, "Hadith commentary");

type Props = { book?: string; number?: string | number; reference?: string; variant?: "action" | "pill" };

// زر «تفسير الحديث» مع نافذة عائمة تعرض شرح الحديث. يختفي الزر إن لم يوجد شرح، ويغلق بالنقر خارج النافذة.
export function HadithSharhButton({ book, number, reference, variant = "pill" }: Props) {
  const { colors } = useSulyTheme();
  const [open, setOpen] = useState(false);
  const key = book !== undefined && number !== undefined ? sharhKey(book, number) : reference ? sharhKeyFromReference(reference) : null;
  const sharh = findSharh(key);
  if (!sharh) return null;
  const paragraphs = sharh.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const action = variant === "action";
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={sharhLabel()}
        onPress={() => setOpen(true)}
        style={({ pressed }) => ({
          minHeight: 42,
          ...(action ? { flex: 1 } : { alignSelf: "flex-end" as const }),
          flexDirection: rowDir(),
          alignItems: "center",
          justifyContent: "center",
          gap: action ? 5 : 7,
          borderRadius: 13,
          borderWidth: 1,
          borderColor: colors.border,
          paddingHorizontal: action ? 4 : 12,
          opacity: pressed ? 0.72 : 1,
        })}
      >
        <MaterialCommunityIcons name="book-open-variant" size={action ? 16 : 18} color={colors.muted} />
        <Text numberOfLines={1} style={{ color: colors.text, fontSize: action ? 11 : 12, fontWeight: "800" }}>{sharhLabel()}</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable accessibilityLabel={pick("إغلاق", "Close")} onPress={() => setOpen(false)} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "center", padding: 18 }}>
          <Pressable onPress={() => undefined} style={{ maxHeight: "82%", backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, overflow: "hidden" }}>
            <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10, padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
              <MaterialCommunityIcons name="book-open-variant" size={22} color={colors.gold} />
              <Text style={{ flex: 1, color: colors.text, fontSize: fs(18), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{sharhLabel()}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel={pick("إغلاق", "Close")} onPress={() => setOpen(false)} hitSlop={10}>
                <MaterialCommunityIcons name="close" size={22} color={colors.muted} />
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
              {paragraphs.map((p, i) => (
                <Text key={i} style={{ color: colors.text, fontSize: fs(17), lineHeight: fs(33), textAlign: startAlign(), fontFamily: "Amiri" }}>{p}</Text>
              ))}
              <Text style={{ color: colors.muted, fontSize: fs(11), textAlign: startAlign() }}>{pick("المصدر: ", "Source: ")}{sharh.source}</Text>
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
