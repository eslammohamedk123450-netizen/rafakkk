import { fs } from "@/lib/typography";
// حوار «ما الجديد»: يظهر مرة واحدة لكل إصدار على أندرويد، ويمكن إغلاقه.
import { useEffect, useState } from "react";
import { Modal, Platform, Pressable, ScrollView, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SulyButton, useSulyTheme } from "@/components/suly-ui";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { readGuideAck } from "@/lib/permissions/guide";
import { WHATS_NEW_CLOSE, WHATS_NEW_ID, WHATS_NEW_ITEMS, WHATS_NEW_TITLE } from "@/lib/whats-new/content";
import { decideWhatsNew, WHATS_NEW_KEY } from "@/lib/whats-new/logic";

export function WhatsNew() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (Platform.OS === "web") return;
    let alive = true;
    const timer = setTimeout(() => {
      void (async () => {
        try {
          const [stored, ack] = await Promise.all([AsyncStorage.getItem(WHATS_NEW_KEY), readGuideAck()]);
          const decision = decideWhatsNew({ stored, current: WHATS_NEW_ID, existingUser: ack.seen, platform: Platform.OS });
          if (decision.markSeen) await AsyncStorage.setItem(WHATS_NEW_KEY, WHATS_NEW_ID);
          if (alive && decision.show) setOpen(true);
        } catch {
          /* التخزين غير متاح: لا نعرض شيئًا */
        }
      })();
    }, 2500);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

  return <WhatsNewModal visible={open} onClose={() => setOpen(false)} />;
}

/** القائمة الكاملة لمميزات الإصدار؛ مصدرها الوحيد lib/whats-new/content.ts. تُفتح من الإعدادات ومن نافذة التحديث بلا حد للمرات. */
export function WhatsNewModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { colors } = useSulyTheme();
  const { lang } = useLanguage();
  if (!visible) return null;
  const en = lang === "en";
  const close = onClose;
  return (
    <Modal visible transparent animationType="fade" onRequestClose={close}>
      <Pressable accessibilityLabel={en ? WHATS_NEW_CLOSE.en : WHATS_NEW_CLOSE.ar} onPress={close} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", padding: 18 }}>
        <Pressable onPress={() => undefined} style={{ maxHeight: "86%", backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, overflow: "hidden" }}>
          <View style={{ flexDirection: rowDir(), alignItems: "center", gap: 10, padding: 16, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <MaterialCommunityIcons name="gift-outline" size={24} color={colors.gold} />
            <Text style={{ flex: 1, color: colors.text, fontSize: fs(19), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{en ? WHATS_NEW_TITLE.en : WHATS_NEW_TITLE.ar}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel={en ? WHATS_NEW_CLOSE.en : WHATS_NEW_CLOSE.ar} onPress={close} hitSlop={10}>
              <MaterialCommunityIcons name="close" size={22} color={colors.muted} />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
            {WHATS_NEW_ITEMS.map((item) => (
              <View key={item.icon} style={{ flexDirection: rowDir(), alignItems: "flex-start", gap: 10 }}>
                <MaterialCommunityIcons name={item.icon as never} size={22} color={colors.accent} style={{ marginTop: 3 }} />
                <Text style={{ flex: 1, color: colors.text, fontSize: fs(16), lineHeight: fs(28), textAlign: startAlign(), fontFamily: "Amiri" }}>{en ? item.en : item.ar}</Text>
              </View>
            ))}
          </ScrollView>
          <View style={{ padding: 16, borderTopWidth: 1, borderTopColor: colors.border }}>
            <SulyButton title={en ? WHATS_NEW_CLOSE.en : WHATS_NEW_CLOSE.ar} onPress={close} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
