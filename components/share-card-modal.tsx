import { fs } from "@/lib/typography";
import { useRef, useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { ShareCardView } from "@/components/share-card";
import { SulyButton, useSulyTheme } from "@/components/suly-ui";
import { rowDir, useLanguage } from "@/lib/i18n";
import * as Clipboard from "expo-clipboard";
import { canShareAsCard, SHARE_CARD_THEMES, shareCardPlainText, type ShareCardData } from "@/lib/share-card";
import { shareCardImage } from "@/lib/share-image";

export function ShareCardModal({ card, onClose }: { card: ShareCardData | null; onClose: () => void }) {
  const { colors } = useSulyTheme();
  const { t } = useLanguage();
  const viewRef = useRef<View>(null);
  const [themeId, setThemeId] = useState("green");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const share = async () => {
    if (!card) return;
    setBusy(true);
    setMessage("");
    const result = await shareCardImage(card, themeId, viewRef.current);
    setBusy(false);
    if (result === "saved") setMessage(t("shareCard.saved"));
    else if (result === "failed") setMessage(t("shareCard.failed"));
  };

  const copy = async () => {
    if (!card) return;
    try {
      const ok = await Clipboard.setStringAsync(shareCardPlainText(card));
      setMessage(ok ? t("shareCard.copied") : t("shareCard.failed"));
    } catch {
      setMessage(t("shareCard.failed"));
    }
  };
  const cardOk = card !== null && canShareAsCard(card.text);

  return (
    <Modal visible={card !== null} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.6)", padding: 10 }}>
        <View style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 22, maxHeight: "94%", overflow: "hidden" }}>
          <View style={{ padding: 14, borderBottomWidth: 1, borderBottomColor: colors.border, flexDirection: rowDir(), justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ color: colors.text, fontWeight: "800", fontSize: fs(17) }}>{t("shareCard.title")}</Text>
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel={t("shareCard.close")}><Text style={{ color: colors.gold, fontWeight: "700" }}>{t("shareCard.close")}</Text></Pressable>
          </View>
          <ScrollView contentContainerStyle={{ padding: 14, gap: 12, alignItems: "center" }}>
            {card && cardOk ? <ShareCardView ref={viewRef} card={card} themeId={themeId} width={300} /> : null}
            {card && !cardOk ? <Text style={{ color: colors.muted, textAlign: "center", lineHeight: fs(22) }}>{t("shareCard.tooLong")}</Text> : null}
            {cardOk ? <View style={{ flexDirection: rowDir(), gap: 8 }}>
              {SHARE_CARD_THEMES.map((theme) => (
                <Pressable
                  key={theme.id}
                  onPress={() => setThemeId(theme.id)}
                  accessibilityRole="button"
                  accessibilityLabel={t("shareCard.color", { name: theme.label })}
                  style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: theme.bg, borderWidth: 3, borderColor: themeId === theme.id ? colors.gold : colors.border }}
                />
              ))}
            </View> : null}
            {cardOk ? <View style={{ alignSelf: "stretch" }}><SulyButton title={busy ? t("shareCard.busy") : t("shareCard.share")} onPress={share} disabled={busy} /></View> : null}
            <View style={{ alignSelf: "stretch" }}><SulyButton title={t("shareCard.copy")} secondary onPress={copy} /></View>
            {message ? <Text style={{ color: colors.gold, textAlign: "center" }}>{message}</Text> : null}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
