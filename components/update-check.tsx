import { fs } from "@/lib/typography";
// يفحص التحديث عند تشغيل التطبيق ويعرض نافذة فيها مميزات الإصدار الجديد وزر التحميل.
import { useEffect, useState } from "react";
import { Linking, Modal, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SulyButton, useSulyTheme } from "@/components/suly-ui";
import { WhatsNewModal } from "@/components/whats-new";
import { rowDir, startAlign, useLanguage } from "@/lib/i18n";
import { checkForUpdate } from "@/lib/updates/update-check";
import type { LatestInfo } from "@/lib/updates/compare";
import { pickNotes } from "@/lib/updates/notes";

export function UpdateCheck() {
  const { colors } = useSulyTheme();
  const { lang } = useLanguage();
  const [latest, setLatest] = useState<LatestInfo | null>(null);
  const [showFeatures, setShowFeatures] = useState(false);

  useEffect(() => {
    if (Platform.OS === "web") return;
    const timer = setTimeout(() => {
      void checkForUpdate().then((r) => {
        if (!r.available || !r.latest?.apkUrl) return;
        setLatest(r.latest);
      }).catch(() => undefined);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!latest?.apkUrl) return null;
  const en = lang === "en";
  const url = latest.apkUrl;
  const notes = pickNotes(latest, lang);
  const close = () => setLatest(null);
  const title = en ? "A new update is available" : "يتوفر تحديث جديد";
  const sub = latest.versionName
    ? en ? `Version ${latest.versionName} is available now.` : `الإصدار ${latest.versionName} متاح الآن.`
    : en ? "A new version is available now." : "إصدار جديد متاح الآن.";
  return (
    <>
      <Modal visible={!showFeatures} transparent animationType="fade" onRequestClose={close}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", padding: 18 }}>
          <View style={{ maxHeight: "86%", backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, overflow: "hidden" }}>
            <View style={{ padding: 16, gap: 4, borderBottomWidth: 1, borderBottomColor: colors.border }}>
              <Text style={{ color: colors.text, fontSize: fs(19), fontWeight: "900", textAlign: startAlign(), fontFamily: "Amiri-Bold" }}>{title}</Text>
              <Text style={{ color: colors.muted, textAlign: startAlign() }}>{sub}</Text>
            </View>
            {notes.length > 0 ? (
              <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
                <Text style={{ color: colors.text, fontWeight: "700", textAlign: startAlign() }}>{en ? "What's in this update" : "ما في هذا التحديث"}</Text>
                {notes.map((n, i) => (
                  <View key={i} style={{ flexDirection: rowDir(), alignItems: "flex-start", gap: 10 }}>
                    <MaterialCommunityIcons name="check-circle-outline" size={20} color={colors.accent} style={{ marginTop: 3 }} />
                    <Text style={{ flex: 1, color: colors.text, fontSize: fs(16), lineHeight: fs(27), textAlign: startAlign(), fontFamily: "Amiri" }}>{n}</Text>
                  </View>
                ))}
              </ScrollView>
            ) : null}
            <View style={{ padding: 16, gap: 8, borderTopWidth: 1, borderTopColor: colors.border }}>
              <SulyButton title={en ? "Download update" : "تحميل التحديث"} onPress={() => { Linking.openURL(url).catch(() => undefined); close(); }} />
              <SulyButton title={en ? "What's new" : "ما الجديد"} secondary onPress={() => setShowFeatures(true)} />
              <SulyButton title={en ? "Later" : "لاحقًا"} secondary onPress={close} />
            </View>
          </View>
        </View>
      </Modal>
      <WhatsNewModal visible={showFeatures} onClose={() => setShowFeatures(false)} />
    </>
  );
}
